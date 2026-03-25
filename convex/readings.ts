import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const listByPatient = query({
  args: {
    patientId: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 300;
    return await ctx.db
      .query("readings")
      .withIndex("by_patient", (q) => q.eq("patientId", args.patientId))
      .order("desc")
      .take(limit);
  },
});

export const latest = query({
  args: {
    patientId: v.string(),
    count: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const count = args.count ?? 50;
    return await ctx.db
      .query("readings")
      .withIndex("by_patient", (q) => q.eq("patientId", args.patientId))
      .order("desc")
      .take(count);
  },
});

export const ingest = mutation({
  args: {
    patientId: v.string(),
    doppler: v.number(),
    piezo: v.number(),
    timestamp: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("readings", {
      patientId: args.patientId,
      doppler: args.doppler,
      piezo: args.piezo,
      timestamp: args.timestamp ?? Date.now(),
    });
  },
});

export const ingestBatch = mutation({
  args: {
    readings: v.array(
      v.object({
        patientId: v.string(),
        doppler: v.number(),
        piezo: v.number(),
        timestamp: v.number(),
      })
    ),
  },
  handler: async (ctx, args) => {
    for (const reading of args.readings) {
      await ctx.db.insert("readings", reading);
    }
  },
});
