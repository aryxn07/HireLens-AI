// small helper component just for the score bars, avoids repeating the same jsx
function ScoreBar({ label, score }) {
  return (
    <div className="mb-3">
      <div className="d-flex justify-content-between mb-1">
        <span className="fw-semibold">{label}</span>
        <span className="text-muted">{score}/100</span>
      </div>
      <div className="ra-progress-track">
        <div className="ra-progress-fill" style={{ width: score + "%" }} />
      </div>
    </div>
  );
}

export default function ResultsDashboard({ analysis, onReset }) {
  const overallScore = analysis.overallScore;
  const skills = analysis.skills;
  const experience = analysis.experience;
  const education = analysis.education;
  const projects = analysis.projects;
  const relevance = analysis.relevance;
  const strengths = analysis.strengths;
  const weaknesses = analysis.weaknesses;
  const suggestions = analysis.suggestions;
  const summary = analysis.summary;

  return (
    <div className="mx-auto" style={{ maxWidth: 1100 }}>
      {/* TOP ROW - score block and summary block side by side, same height */}
      <div className="row g-4 mb-4">
        <div className="col-lg-6">
          <div className="ra-card p-4 text-center h-100 d-flex flex-column justify-content-center">
            <div className="text-muted text-uppercase small mb-3" style={{ letterSpacing: "0.08em" }}>
              Your Score
            </div>
            <div className="ra-score-circle">
              <div>
                <div className="fs-2 fw-bold" style={{ color: "var(--ra-green-dark)" }}>
                  {overallScore}
                </div>
                <div className="text-muted small">/ 100</div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="ra-card p-4 h-100">
            <h3 className="h6 mb-3">Summary</h3>
            <p className="mb-0">{summary}</p>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* LEFT HALF - skills matched, category breakdown */}
        <div className="col-lg-6">
          <div className="ra-card p-4 mb-4">
            <h2 className="h5 mb-3">Skills Matched</h2>
            <ScoreBar label="Skills" score={skills.score} />

            <div className="row g-3 mt-1">
              <div className="col-6">
                <div className="small fw-semibold text-muted mb-2">MATCHED</div>
                <div className="d-flex flex-wrap gap-2">
                  {skills.matched.length === 0 && <span className="text-muted small">None found</span>}
                  {skills.matched.map((skill) => (
                    <span key={skill} className="badge ra-badge-match px-2 py-2">
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="col-6">
                <div className="small fw-semibold text-muted mb-2">MISSING</div>
                <div className="d-flex flex-wrap gap-2">
                  {skills.missing.length === 0 && <span className="text-muted small">None - great coverage</span>}
                  {skills.missing.map((skill) => (
                    <span key={skill} className="badge ra-badge-missing px-2 py-2">
                      ✗ {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="ra-card p-4 mb-4">
            <h2 className="h5 mb-3">Category Breakdown</h2>
            <ScoreBar label="Experience" score={experience.score} />
            <ScoreBar label="Education" score={education.score} />
            <ScoreBar label="Projects" score={projects.score} />
            <ScoreBar label="Job-role Relevance" score={relevance.score} />
          </div>
        </div>

        {/* RIGHT HALF - strengths, areas to improve, suggestions */}
        <div className="col-lg-6">
          <div className="ra-card p-4 mb-4">
            <h3 className="h6 mb-3">Strengths</h3>
            <ul className="ps-3 mb-0">
              {strengths.map((item, index) => (
                <li key={index} className="mb-2">{item}</li>
              ))}
            </ul>
          </div>

          <div className="ra-card p-4 mb-4">
            <h3 className="h6 mb-3">Areas to Improve</h3>
            <ul className="ps-3 mb-0">
              {weaknesses.map((item, index) => (
                <li key={index} className="mb-2">{item}</li>
              ))}
            </ul>
          </div>

          <div className="ra-card p-4 mb-4">
            <h3 className="h6 mb-3">Suggestions</h3>
            <ul className="ps-3 mb-0">
              {suggestions.map((item, index) => (
                <li key={index} className="mb-2">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <button className="btn ra-btn-green w-100 mb-5 py-2" onClick={onReset}>
        Analyze Another Resume
      </button>
    </div>
  );
}