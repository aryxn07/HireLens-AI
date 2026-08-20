import mongoose from "mongoose";

// stores the AI's analysis of a resume vs a job description
const analysisSchema = new mongoose.Schema(
  {
    resumeId: { type: mongoose.Schema.Types.ObjectId, ref: "Resume", required: true },
    jobDescription: { type: String, required: true },

    overallScore: { type: Number, required: true },

    skills: {
      matched: [String],
      missing: [String],
      score: Number,
    },

    experience: {
      score: Number,
      feedback: String,
    },

    education: {
      score: Number,
      feedback: String,
    },

    projects: {
      score: Number,
      feedback: String,
    },

    relevance: {
      score: Number,
      feedback: String,
    },

    strengths: [String],
    weaknesses: [String],
    suggestions: [String],
    summary: String,
  },
  { timestamps: true }
);

export default mongoose.model("Analysis", analysisSchema);
