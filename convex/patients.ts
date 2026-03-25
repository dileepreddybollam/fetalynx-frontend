import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: { createdBy: v.optional(v.string()) },
  handler: async (ctx, args) => {
    if (args.createdBy) {
      return await ctx.db
        .query("patients")
        .withIndex("by_creator", (q) => q.eq("createdBy", args.createdBy!))
        .collect();
    }
    return await ctx.db.query("patients").collect();
  },
});

export const get = query({
  args: { id: v.id("patients") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    age: v.number(),
    gestationalAge: v.string(),
    notes: v.string(),
    createdBy: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("patients", {
      ...args,
      createdAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("patients"),
    name: v.string(),
    age: v.number(),
    gestationalAge: v.string(),
    notes: v.string(),
  },
  handler: async (ctx, args) => {
    const { id, ...data } = args;
    await ctx.db.patch(id, data);
  },
});

export const remove = mutation({
  args: { id: v.id("patients") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
