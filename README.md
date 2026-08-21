# HireLens AI

AI-powered Resume & Job Description Analyzer built with the MERN stack.

## Features

* Upload PDF resume
* Compare resume with Job Description
* AI-powered skill matching
* Identify matched and missing skills
* Generate candidate score and feedback
* Provide resume improvement suggestions

## Scoring System

| Category   |   Weight |
| ---------- | -------: |
| Skills     |  **50%** |
| Experience |  **20%** |
| Education  |  **10%** |
| Projects   |  **10%** |
| Relevance  |  **10%** |
| **Total**  | **100%** |

### Score Formula

```text
Overall Score =
(Skills × 0.50) +
(Experience × 0.20) +
(Education × 0.10) +
(Projects × 0.10) +
(Relevance × 0.10)
```

## Tech Stack

**Frontend:** React, Vite, Bootstrap
**Backend:** Node.js, Express.js
**Database:** MongoDB, Mongoose
**AI:** Google Gemini API
**Other:** PDF text extraction, REST APIs

## Setup

```bash
git clone <repository-url>
cd HireLens-AI

cd server
npm install

cd ../client
npm install
```

Create `server/.env`:

```env
PORT=4000
MONGODB_URI=your_mongodb_uri
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend and frontend using their respective npm commands.

## Author

**Aryan Raj**

