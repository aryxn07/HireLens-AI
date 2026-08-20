import { useState } from "react";

export default function UploadForm({ onSubmit, loading }) {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);

  function handleFileChange(e) {
    setFile(e.target.files[0]);
  }

  // basic drag and drop, nothing fancy
  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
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
    <div className="ra-hero">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* left side - the actual form */}
          <div className="col-lg-6">
            <h1 className="ra-headline mb-3">Is your resume good enough?</h1>
            <p className="text-muted mb-4" style={{ fontSize: "18px" }}>
              Upload your resume and a job description and get an AI-scored
              breakdown of skills matched, missing skills, and how to improve it.
            </p>

            <form onSubmit={handleSubmit}>
              <label
                className="ra-dropzone d-block mb-3"
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                style={dragOver ? { borderColor: "#2ec4a6" } : {}}
              >
                <input type="file" accept="application/pdf" onChange={handleFileChange} hidden />
                {file ? (
                  <div>📄 {file.name}</div>
                ) : (
                  <div>
                    Drop your resume here or click to choose a file.
                    <br />
                    <small className="text-muted">PDF only, max 5MB.</small>
                  </div>
                )}
              </label>

              <textarea
                className="form-control mb-3"
                rows={6}
                placeholder="Paste the job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />

              {error && <div className="alert alert-danger py-2">{error}</div>}

              <button type="submit" className="btn ra-btn-green w-100 py-2" disabled={loading}>
                {loading ? "Analyzing..." : "Analyze My Resume"}
              </button>

              <div className="text-muted small mt-3">
                🔒 We never share your data with 3rd parties.
              </div>
            </form>
          </div>

          {/* right side - just a fake preview, doesn't do anything, purely for looks */}
          <div className="col-lg-6 d-none d-lg-block">
            <div className="ra-preview-card">
              <div className="d-flex justify-content-between mb-3">
                <strong>Resume Score</strong>
                <span className="ra-score-badge">86/100</span>
              </div>

              <div className="ra-fake-line" style={{ width: "90%" }} />
              <div className="ra-fake-line" style={{ width: "75%" }} />
              <div className="ra-fake-line" style={{ width: "85%" }} />

              <hr />

              <div className="d-flex justify-content-between small mb-2">
                <span>Skills Match</span>
                <span className="text-success fw-bold">82%</span>
              </div>
              <div className="ra-progress-track mb-3">
                <div className="ra-progress-fill" style={{ width: "82%" }} />
              </div>

              <div className="ra-fake-line" style={{ width: "60%" }} />
              <div className="ra-fake-line" style={{ width: "95%" }} />
              <div className="ra-fake-line" style={{ width: "70%" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

