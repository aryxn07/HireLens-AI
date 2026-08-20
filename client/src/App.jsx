import { useState } from "react";
import UploadForm from "./components/UploadForm.jsx";
import ResultsDashboard from "./components/ResultsDashboard.jsx";
import { analyzeResume } from "./api.js";

export default function App() {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(file, jobDescription) {
    setLoading(true);
    setError("");

    try {
      const data = await analyzeResume(file, jobDescription);
      setAnalysis(data.analysis);
    } catch (err) {
      console.log(err);
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError("Something went wrong, please try again");
      }
    }

    setLoading(false);
  }

  function handleReset() {
    setAnalysis(null);
  }

  return (
    <div className="py-5 px-3">
      {error && (
        <div className="alert alert-danger mx-auto mb-4" style={{ maxWidth: 640 }}>
          {error}
        </div>
      )}

      {analysis ? (
        <ResultsDashboard analysis={analysis} onReset={handleReset} />
      ) : (
        <UploadForm onSubmit={handleSubmit} loading={loading} />
      )}
    </div>
  );
}
