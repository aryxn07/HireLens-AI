import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

let geminiModel = null;

function getModel() {
  if (geminiModel) {
    return geminiModel;
  }

  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing, check your .env file");
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  const schema = {
    type: SchemaType.OBJECT,
    properties: {
      skills: {
        type: SchemaType.OBJECT,
        properties: {
          matched: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
          missing: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
          score: { type: SchemaType.NUMBER },
        },
        required: ["matched", "missing", "score"],
      },
      experience: {
        type: SchemaType.OBJECT,
        properties: { score: { type: SchemaType.NUMBER }, feedback: { type: SchemaType.STRING } },
        required: ["score", "feedback"],
      },
      education: {
        type: SchemaType.OBJECT,
        properties: { score: { type: SchemaType.NUMBER }, feedback: { type: SchemaType.STRING } },
        required: ["score", "feedback"],
      },
      projects: {
        type: SchemaType.OBJECT,
        properties: { score: { type: SchemaType.NUMBER }, feedback: { type: SchemaType.STRING } },
        required: ["score", "feedback"],
      },
      relevance: {
        type: SchemaType.OBJECT,
        properties: { score: { type: SchemaType.NUMBER }, feedback: { type: SchemaType.STRING } },
        required: ["score", "feedback"],
      },
      strengths: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
      weaknesses: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
      suggestions: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
      summary: { type: SchemaType.STRING },
    },
    required: [
      "skills",
      "experience",
      "education",
      "projects",
      "relevance",
      "strengths",
      "weaknesses",
      "suggestions",
      "summary",
    ],
  };

  geminiModel = genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || "gemini-3.6-flash",
    generationConfig: {
      temperature: 0.2,
      responseMimeType: "application/json",
      responseSchema: schema,
    },
  });

  return geminiModel;
}

const PROMPT = `You are an expert technical recruiter.
Compare the resume below against the job description and rate the candidate.
Give each category (skills, experience, education, projects, relevance) a score from 0-100.
For skills, list which required skills are matched and which are missing.
Be honest and specific, don't just give generic praise.
Return ONLY the JSON object, nothing else.`;

export async function analyzeResume(resumeText, jobDescription) {
  const fullPrompt =
    PROMPT +
    "\n\nRESUME:\n" +
    resumeText +
    "\n\nJOB DESCRIPTION:\n" +
    jobDescription;

  const model = getModel();
  const result = await model.generateContent(fullPrompt);
  const responseText = result.response.text();

  if (!responseText) {
    throw new Error("Gemini did not return anything");
  }

  const analysis = JSON.parse(responseText);

  const requiredFields = ["skills", "experience", "education", "projects", "relevance"];
  for (let i = 0; i < requiredFields.length; i++) {
    const field = requiredFields[i];
    if (!analysis[field] || typeof analysis[field].score !== "number") {
      throw new Error("AI response is missing " + field + ".score");
    }
  }

  return analysis;
}
