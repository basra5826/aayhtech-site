import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // One row per open page in a room. Rows are removed when players leave.
  peers: defineTable({ room: v.string(), peer: v.string(), key: v.string(), data: v.string() })
    .index("by_room", ["room"])
    .index("by_room_peer", ["room", "peer"]),
  // Heartbeats live apart from peers so that they do not re-send the room to everyone.
  beats: defineTable({ room: v.string(), peer: v.string(), at: v.number() })
    .index("by_room_peer", ["room", "peer"])
    .index("by_at", ["at"]),
  // One row per 3-number room. tok tells this party apart from an earlier one that had the same number.
  rooms: defineTable({ room: v.string(), tok: v.string(), at: v.number() })
    .index("by_room", ["room"])
    .index("by_at", ["at"]),
});
