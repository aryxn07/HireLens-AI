import { useState } from "react";

export default function UploadForm({ onSubmit, loading }) {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState("");

  function handleFileChange(e) {
    setFile(e.target.files[0]);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!file) {
      setError("Please attach your resume as a PDF");
      return;
    }
    if (jobDescription.trim() === "") {
      setError("Please paste the job description");
      return;
    }

    setError("");
    onSubmit(file, jobDescription);
  }

  return (
    <div className="ra-card p-4 p-md-5 mx-auto" style={{ maxWidth: 640 }}>
      <h1 className="ra-display h3 mb-1">Resume Analyzer</h1>
      <p className="text-muted mb-4">
        Upload a resume and a job description to get a scored breakdown of the fit.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label fw-semibold">Resume (PDF)</label>
          <input type="file" accept="application/pdf" className="form-control" onChange={handleFileChange} />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Job Description</label>
          <textarea
            className="form-control"
            rows={8}
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
        </div>

        {error && <div className="alert alert-danger py-2">{error}</div>}

        <button type="submit" className="btn w-100 py-2 text-white" style={{ background: "var(--ra-accent)" }} disabled={loading}>
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </form>
    </div>
  );
}
