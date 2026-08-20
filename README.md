# Resume Analyzer (MERN)

Upload a resume PDF + a job description → get an AI-scored, structured breakdown
(skills match, experience/education/projects fit, strengths, weaknesses, suggestions).

Implements Phases 1–9 of the plan. Auth (Phase 10) is intentionally left out for now,
per the plan's own advice: get the core pipeline working first.

## Structure

```
resume-analyzer/
├── server/            Express API
│   ├── models/        Resume.js, Analysis.js (Mongoose)
│   ├── routes/        resumeRoutes.js
│   ├── controllers/   resumeController.js (the analyze pipeline)
│   ├── utils/
│   │   ├── pdfParser.js    PDF -> plain text (pdf-parse)
│   │   ├── aiAnalyzer.js   Gemini call — returns per-category scores only
│   │   └── scoring.js      Deterministic weighted overall score (pure JS, no AI)
│   └── index.js
└── client/            React + Vite + Bootstrap
    └── src/
        ├── components/UploadForm.jsx
        ├── components/ResultsDashboard.jsx
        ├── api.js
        └── App.jsx
```

## Pipeline (matches Phase 8)

```
POST /api/resume/analyze  (multipart: resume=<file.pdf>, jobDescription=<string>)
  -> extractResumeText()      Phase 4
  -> save Resume doc
  -> analyzeResume()          Phase 6 — Gemini returns strict JSON per category
                               (skills/experience/education/projects/relevance scores only —
                               it never sees the weights or computes an overall score)
  -> calculateOverallScore()  Phase 7 — weighted average, computed in utils/scoring.js
  -> save Analysis doc
  -> return { resumeId, analysis }
```

### Weighted scoring (Phase 7)

Defined in `server/utils/scoring.js`, entirely separate from the Gemini prompt:

| Category   | Weight |
|------------|--------|
| Skills     | 50%    |
| Experience | 20%    |
| Education  | 10%    |
| Projects   | 10%    |
| Relevance  | 10%    |

The AI scores each category 0–100; the overall score is computed deterministically
from those numbers so it's explainable and reproducible — not a black-box guess.

## Setup

### 1. Backend

```bash
cd server
npm install
cp .env.example .env
# fill in MONGO_URI and GEMINI_API_KEY in .env
npm run dev
```

Requires a running MongoDB instance (local `mongod`, or a free Atlas cluster —
just drop the connection string into `MONGO_URI`).

Get a `GEMINI_API_KEY` from [Google AI Studio](https://aistudio.google.com/apikey) —
free tier is enough for development.

The AI call uses the Gemini API (`gemini-1.5-flash` by default) in
`utils/aiAnalyzer.js`, with Gemini's structured-output mode (`responseSchema`)
forcing the JSON shape rather than just prompting for it. If you'd rather use
OpenAI or Claude, that's the only file you need to touch — the JSON contract it
returns (`skills`, `experience`, `education`, `projects`, `relevance`,
`strengths`, `weaknesses`, `suggestions`, `summary`) is what the rest of the
app depends on.

### 2. Frontend

```bash
cd client
npm install
npm run dev
```

Opens on `http://localhost:5173`, proxying `/api` to the backend on `:5000`
(see `vite.config.js`).

## Next steps (not built yet)

- **Phase 10 — Auth**: JWT + bcrypt, `User` model, associate `User -> Resume -> Analysis`,
  protect `/api/resume/*` routes with auth middleware.
- A `GET /api/resume/history` endpoint + a "past analyses" list view, once auth exists
  (`Analysis` already stores `resumeId` and timestamps, so this is mostly UI + one route).
- Swap `pdf-parse` for an OCR fallback if you want to support scanned/image-based resumes.
