import { v } from "convex/values";
import { internalMutation, mutation, MutationCtx, query } from "./_generated/server";

const GONE = 20_000; // a page silent for this long has left
const MAX_PEERS = 40;
const MAX_DATA = 16_000;
const ID = /^[a-z0-9]{6,40}$/;
const ROOM = /^family-[a-z]{4}$/;

const find = (ctx: MutationCtx, room: string, peer: string) =>
  ctx.db.query("peers").withIndex("by_room_peer", (q) => q.eq("room", room).eq("peer", peer)).unique();

const beatRow = (ctx: MutationCtx, room: string, peer: string) =>
  ctx.db.query("beats").withIndex("by_room_peer", (q) => q.eq("room", room).eq("peer", peer)).unique();

async function remove(ctx: MutationCtx, room: string, peer: string) {
  const row = await find(ctx, room, peer);
  if (row) await ctx.db.delete(row._id);
  const beat = await beatRow(ctx, room, peer);
  if (beat) await ctx.db.delete(beat._id);
}

/** Everyone in a room. The private key is never returned. */
export const list = query({
  args: { room: v.string() },
  handler: async (ctx, { room }) => {
    if (!ROOM.test(room)) return [];
    const rows = await ctx.db.query("peers").withIndex("by_room", (q) => q.eq("room", room)).take(MAX_PEERS);
    return rows.map(({ peer, data }) => ({ peer, data }));
  },
});

/** Save this page's own state. Only the page holding the key can change its row. */
export const set = mutation({
  args: { room: v.string(), peer: v.string(), key: v.string(), data: v.string() },
  handler: async (ctx, { room, peer, key, data }) => {
    if (!ROOM.test(room) || !ID.test(peer) || !ID.test(key) || data.length > MAX_DATA) throw new Error("invalid");
    const row = await find(ctx, room, peer);
    if (row) {
      if (row.key !== key) throw new Error("not yours");
      if (row.data !== data) await ctx.db.patch(row._id, { data });
      return;
    }
    const all = await ctx.db.query("peers").withIndex("by_room", (q) => q.eq("room", room)).collect();
    // The same tab coming back after a reload replaces its old self.
    const old = all.filter((p) => p.key === key);
    for (const p of old) await remove(ctx, room, p.peer);
    if (all.length - old.length >= MAX_PEERS) throw new Error("full");
    await ctx.db.insert("peers", { room, peer, key, data });
    await ctx.db.insert("beats", { room, peer, at: Date.now() });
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
    if (row && row.key === key) await remove(ctx, room, peer);
  },
});

/** Rooms that everyone walked away from. Runs every hour. */
export const sweep = internalMutation({
  args: {},
  handler: async (ctx) => {
    const old = await ctx.db.query("beats").withIndex("by_at", (q) => q.lt("at", Date.now() - 10 * 60_000)).take(500);
    for (const b of old) await remove(ctx, b.room, b.peer);
  },
});
