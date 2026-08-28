import Resume from "../models/Resume.js";
import Analysis from "../models/Analysis.js";
import { extractResumeText } from "../utils/pdfParser.js";
import { analyzeResume } from "../utils/aiAnalyzer.js";
import { calculateOverallScore } from "../utils/scoring.js";


export async function analyzeResumeController(req, res) {
  console.log("analyzeResumeController was called");
  try {
    const jobDescription = req.body.jobDescription;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: "Please upload a resume PDF" });
    }
    if (!jobDescription || jobDescription.trim() === "") {
      return res.status(400).json({ error: "Please add a job description" });
    }

    const extractedText = await extractResumeText(file.buffer);

    
    const resume = await Resume.create({
      originalFileName: file.originalname,
      extractedText: extractedText,
    });

    
    const aiResult = await analyzeResume(extractedText, jobDescription);

   
    const overallScore = calculateOverallScore(aiResult);

    
    const analysis = await Analysis.create({
      resumeId: resume._id,
      jobDescription: jobDescription,
      overallScore: overallScore,
      skills: aiResult.skills,
      experience: aiResult.experience,
      education: aiResult.education,
      projects: aiResult.projects,
      relevance: aiResult.relevance,
      strengths: aiResult.strengths || [],
      weaknesses: aiResult.weaknesses || [],
      suggestions: aiResult.suggestions || [],
      summary: aiResult.summary || "",
    });

    res.status(201).json({ resumeId: resume._id, analysis: analysis });
  } catch (err) {
    console.log("Error analyzing resume:", err);
    res.status(500).json({ error: err.message || "Failed to analyze resume" });
  }
}


export async function getAnalysisController(req, res) {
  try {
    const analysis = await Analysis.findById(req.params.id);
    if (!analysis) {
      return res.status(404).json({ error: "Analysis not found" });
    }
    res.json({ analysis: analysis });
  } catch (err) {
    console.log("Error fetching analysis:", err);
    res.status(500).json({ error: "Failed to fetch analysis" });
  }
}
