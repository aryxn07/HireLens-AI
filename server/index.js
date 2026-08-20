// keep this import at the very top so env vars are ready before
// any other file (like aiAnalyzer.js) tries to read them
import "dotenv/config";

import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import resumeRoutes from "./routes/resumeRoutes.js";

const app = express();

import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

// simple health check, useful for testing if server is up
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/resume", resumeRoutes);

// basic error handler - catches things like multer errors (wrong file type, too big, etc)
app.use((err, req, res, next) => {
  console.log("Something broke:", err.message);
  res.status(400).json({ error: err.message || "Something went wrong" });
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected!");
    app.listen(PORT, () => {
      console.log("Server running on port " + PORT);
    });
  })
  .catch((err) => {
    console.log("Could not connect to MongoDB:", err);
  });
