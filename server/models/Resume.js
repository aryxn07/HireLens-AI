import mongoose from "mongoose";

// stores the uploaded resume + the text we pulled out of the PDF
const resumeSchema = new mongoose.Schema(
  {
    originalFileName: { type: String, required: true },
    extractedText: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Resume", resumeSchema);
