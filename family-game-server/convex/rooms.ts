import { v } from "convex/values";
import { internalMutation, mutation, MutationCtx, query, QueryCtx } from "./_generated/server";

const GONE = 20_000; // a page silent for this long has left
const MAX_PEERS = 40;
const MAX_DATA = 16_000;
const ID = /^[a-z0-9]{6,40}$/;
const HOLD = 20 * 60_000; // a quiet room keeps its number for this long
const TOK = /^[a-z0-9]{4,12}$/;
const NUMBER = /^family-[1-9][0-9]{2}$/;
const ROOM = /^family-([a-z]{4}|[1-9][0-9]{2})$/; // letters: pages opened before numbers came

const find = (ctx: MutationCtx, room: string, peer: string) =>
  ctx.db.query("peers").withIndex("by_room_peer", (q) => q.eq("room", room).eq("peer", peer)).unique();

const beatRow = (ctx: MutationCtx, room: string, peer: string) =>
  ctx.db.query("beats").withIndex("by_room_peer", (q) => q.eq("room", room).eq("peer", peer)).unique();

const roomRow = (ctx: QueryCtx, room: string) =>
  ctx.db.query("rooms").withIndex("by_room", (q) => q.eq("room", room)).unique();

const lastSeen = async (ctx: MutationCtx, room: string) => {
  const beats = await ctx.db.query("beats").withIndex("by_room_peer", (q) => q.eq("room", room)).collect();
  return Math.max(0, ...beats.map((b) => b.at));
};

async function remove(ctx: MutationCtx, room: string, peer: string) {
  const row = await find(ctx, room, peer);
  if (row) await ctx.db.delete(row._id);
  const beat = await beatRow(ctx, room, peer);
  if (beat) await ctx.db.delete(beat._id);
}

/** Start a room: picks a 3-digit number that nobody is using. Null if every number is taken. */
export const open = mutation({
  args: { tok: v.string() },
  handler: async (ctx, { tok }) => {
    if (!TOK.test(tok)) throw new Error("invalid");
    const from = Math.floor(Math.random() * 900);
    for (let i = 0; i < 900; i++) {
      // 7 shares no factor with 900, so this visits every number once.
      const n = String(100 + ((from + i * 7) % 900)), room = "family-" + n;
      const row = await roomRow(ctx, room);
      if (row) {
        if (Date.now() - Math.max(row.at, await lastSeen(ctx, room)) < HOLD) continue;
        await ctx.db.delete(row._id);
      }
      const old = await ctx.db.query("peers").withIndex("by_room", (q) => q.eq("room", room)).collect();
      for (const p of old) await remove(ctx, room, p.peer);
      await ctx.db.insert("rooms", { room, tok, at: Date.now() });
      return n;
    }
    return null;
  },
});

/** Is this room open, and is it still the same party? */
export const has = query({
  args: { room: v.string(), tok: v.optional(v.string()) },
  handler: async (ctx, { room, tok }) => {
    if (!NUMBER.test(room)) return false;
    const row = await roomRow(ctx, room);
    return !!row && (!tok || row.tok === tok);
  },
});

/** Everyone in a room. The private key is never returned. */
export const list = query({
  args: { room: v.string() },
  handler: async (ctx, { room }) => {
    if (!ROOM.test(room)) return [];
    const rows = await ctx.db.query("peers").withIndex("by_room", (q) => q.eq("room", room)).take(MAX_PEERS);
    return rows.map(({ peer, data }) => ({ peer, data }));
  },
});

/** Save this page's own state. Only the page holding the key can change its row. False if the room is over. */
export const set = mutation({
  args: { room: v.string(), peer: v.string(), key: v.string(), data: v.string(), tok: v.optional(v.string()) },
  handler: async (ctx, { room, peer, key, data, tok }) => {
    if (!ROOM.test(room) || !ID.test(peer) || !ID.test(key) || data.length > MAX_DATA) throw new Error("invalid");
    const row = await find(ctx, room, peer);
    if (row) {
      if (row.key !== key) throw new Error("not yours");
      if (row.data !== data) await ctx.db.patch(row._id, { data });
      return true;
    }
    if (NUMBER.test(room)) {
      const r = await roomRow(ctx, room);
      if (!r || (tok && r.tok !== tok)) return false;
    }
    const all = await ctx.db.query("peers").withIndex("by_room", (q) => q.eq("room", room)).collect();
    // The same tab coming back after a reload replaces its old self.
    const old = all.filter((p) => p.key === key);
    for (const p of old) await remove(ctx, room, p.peer);
    if (all.length - old.length >= MAX_PEERS) throw new Error("full");
    await ctx.db.insert("peers", { room, peer, key, data });
    await ctx.db.insert("beats", { room, peer, at: Date.now() });
    return true;
  },
});

/** "Still here". Also clears out pages that went silent. Returns false if this page was cleared. */
export const beat = mutation({
  args: { room: v.string(), peer: v.string(), key: v.string() },
  handler: async (ctx, { room, peer, key }) => {
    const row = await find(ctx, room, peer);
    if (!row || row.key !== key) return false;
    const now = Date.now();
    const beats = await ctx.db.query("beats").withIndex("by_room_peer", (q) => q.eq("room", room)).collect();
    for (const b of beats) {
      if (b.peer === peer) await ctx.db.patch(b._id, { at: now });
      else if (now - b.at > GONE) await remove(ctx, room, b.peer);
    }
    return true;
  },
});

export const leave = mutation({
  args: { room: v.string(), peer: v.string(), key: v.string() },
  handler: async (ctx, { room, peer, key }) => {
    const row = await find(ctx, room, peer);
    if (!row || row.key !== key) return;
    await remove(ctx, room, peer);
    const r = await roomRow(ctx, room);
    if (r) await ctx.db.patch(r._id, { at: Date.now() });
  },
});

/** Rooms that everyone walked away from. Runs every hour. */
export const sweep = internalMutation({
  args: {},
  handler: async (ctx) => {
    const old = await ctx.db.query("beats").withIndex("by_at", (q) => q.lt("at", Date.now() - HOLD)).take(500);
    for (const b of old) await remove(ctx, b.room, b.peer);
    const rooms = await ctx.db.query("rooms").withIndex("by_at", (q) => q.lt("at", Date.now() - HOLD)).take(500);
    for (const r of rooms) {
      const at = await lastSeen(ctx, r.room);
      if (at) await ctx.db.patch(r._id, { at });
      else await ctx.db.delete(r._id);
    }
  },
});
