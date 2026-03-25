import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  patients: defineTable({
    name: v.string(),
    age: v.number(),
    gestationalAge: v.string(),
    notes: v.string(),
    createdBy: v.string(),
    createdAt: v.number(),
  }).index("by_creator", ["createdBy"]),

  readings: defineTable({
    patientId: v.string(),
    doppler: v.number(),
    piezo: v.number(),
    timestamp: v.number(),
  }).index("by_patient", ["patientId", "timestamp"]),

  aiReports: defineTable({
    patientId: v.string(),
    summary: v.string(),
    riskIndicators: v.array(v.string()),
    recommendations: v.array(v.string()),
    createdAt: v.number(),
  }).index("by_patient", ["patientId"]),
});
