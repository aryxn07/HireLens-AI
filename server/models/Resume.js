import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    originalFileName: { type: String, required: true },
    extractedText: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Resume", resumeSchema);
