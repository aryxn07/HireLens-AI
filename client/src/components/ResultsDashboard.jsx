// small helper component just for the score bars, avoids repeating the same jsx 5 times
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
    <div className="mx-auto" style={{ maxWidth: 760 }}>
      {/* overall score */}
      <div className="ra-card p-4 p-md-5 text-center mb-4">
        <div className="text-muted text-uppercase small mb-1" style={{ letterSpacing: "0.08em" }}>
          Overall Score
        </div>
        <div className="ra-display display-3 fw-bold" style={{ color: "var(--ra-accent)" }}>
          {overallScore}
          <span className="fs-4 text-muted">/100</span>
        </div>
      </div>

      {/* skills */}
      <div className="ra-card p-4 p-md-5 mb-4">
        <h2 className="ra-display h5 mb-3">Skills Match</h2>
        <ScoreBar label="Skills" score={skills.score} />

        <div className="row g-3 mt-1">
          <div className="col-md-6">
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
          <div className="col-md-6">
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

      {/* category breakdown */}
      <div className="ra-card p-4 p-md-5 mb-4">
        <h2 className="ra-display h5 mb-3">Category Breakdown</h2>
        <ScoreBar label="Experience" score={experience.score} />
        <ScoreBar label="Education" score={education.score} />
        <ScoreBar label="Projects" score={projects.score} />
        <ScoreBar label="Job-role Relevance" score={relevance.score} />
      </div>

      {/* strengths / weaknesses */}
      <div className="row g-4 mb-4">
        <div className="col-md-6">
          <div className="ra-card p-4 h-100">
            <h3 className="ra-display h6 mb-3">Strengths</h3>
            <ul className="ps-3 mb-0">
              {strengths.map((item, index) => (
                <li key={index} className="mb-2">{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="col-md-6">
          <div className="ra-card p-4 h-100">
            <h3 className="ra-display h6 mb-3">Areas to Improve</h3>
            <ul className="ps-3 mb-0">
              {weaknesses.map((item, index) => (
                <li key={index} className="mb-2">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* suggestions */}
      <div className="ra-card p-4 p-md-5 mb-4">
        <h3 className="ra-display h6 mb-3">Suggestions</h3>
        <ul className="ps-3 mb-0">
          {suggestions.map((item, index) => (
            <li key={index} className="mb-2">{item}</li>
          ))}
        </ul>
      </div>

      {/* summary */}
      <div className="ra-card p-4 p-md-5 mb-4">
        <h3 className="ra-display h6 mb-3">Summary</h3>
        <p className="mb-0">{summary}</p>
      </div>

      <button className="btn btn-outline-secondary w-100 mb-5" onClick={onReset}>
        Analyze Another Resume
      </button>
    </div>
  );
}
