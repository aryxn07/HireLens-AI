import { Router } from "express";
import multer from "multer";
import { analyzeResumeController, getAnalysisController } from "../controllers/resumeController.js";

const router = Router();

// storing the file in memory instead of on disk, we only need it for a quick parse
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5mb max
  fileFilter: function (req, file, cb) {
    if (file.mimetype !== "application/pdf") {
      cb(new Error("Only PDF files are allowed"));
    } else {
      cb(null, true);
    }
  },
});

router.post("/analyze", upload.single("resume"), analyzeResumeController);
router.get("/analysis/:id", getAnalysisController);

export default router;
