import { mutation } from "./_generated/server";

export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    // Check if already seeded
    const existing = await ctx.db.query("patients").first();
    if (existing) return "Already seeded";

    // Create patients
    const p1 = await ctx.db.insert("patients", {
      name: "Sarah Johnson",
      age: 28,
      gestationalAge: "32 weeks",
      notes: "Regular monitoring, no complications",
      createdBy: "demo@fetalynx.com",
      createdAt: Date.now(),
    });
    const p2 = await ctx.db.insert("patients", {
      name: "Emily Davis",
      age: 31,
      gestationalAge: "28 weeks",
      notes: "First pregnancy, routine checks",
      createdBy: "demo@fetalynx.com",
      createdAt: Date.now(),
    });
    const p3 = await ctx.db.insert("patients", {
      name: "Maria Garcia",
      age: 25,
      gestationalAge: "36 weeks",
      notes: "Third trimester monitoring",
      createdBy: "demo@fetalynx.com",
      createdAt: Date.now(),
    });

    // Seed readings for patient 1 (300 points)
    const now = Date.now();
    for (let i = 0; i < 300; i++) {
      await ctx.db.insert("readings", {
        patientId: p1,
        doppler: 1500 + Math.random() * 1500 + Math.sin(i * 0.05) * 500,
        piezo: 600 + Math.random() * 600 + Math.cos(i * 0.03) * 200,
        timestamp: now - (300 - i) * 2000,
      });
    }

    // Seed readings for patient 2 (150 points)
    for (let i = 0; i < 150; i++) {
      await ctx.db.insert("readings", {
        patientId: p2,
        doppler: 1400 + Math.random() * 1200 + Math.sin(i * 0.04) * 400,
        piezo: 500 + Math.random() * 500 + Math.cos(i * 0.04) * 150,
        timestamp: now - (150 - i) * 2000,
      });
    }

    // Seed an AI report for patient 1
    await ctx.db.insert("aiReports", {
      patientId: p1,
      summary: "Fetal heart rate patterns show reassuring baseline variability with a mean Doppler flow of 1865 units. Piezoelectric contraction monitoring indicates regular uterine activity with normal amplitude. No decelerations detected. Overall assessment: Category I tracing — normal and reassuring.",
      riskIndicators: ["LOW_RISK"],
      recommendations: [
        "Continue routine monitoring at current intervals",
        "No immediate intervention required",
        "Schedule follow-up assessment in 48 hours",
      ],
      createdAt: Date.now(),
    });

    return "Seeded successfully";
  },
});
