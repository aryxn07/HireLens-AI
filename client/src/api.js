import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "/api";
console.log("API baseURL is set to:", baseURL);
const api = axios.create({ baseURL });

export async function analyzeResume(file, jobDescription) {
  const formData = new FormData();
  formData.append("resume", file);
  formData.append("jobDescription", jobDescription);

  const res = await api.post("/resume/analyze", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
}

export async function getAnalysis(id) {
  const res = await api.get("/resume/analysis/" + id);
  return res.data.analysis;
}