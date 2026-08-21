import { useState } from "react";
import UploadForm from "./components/UploadForm.jsx";
import Navbar from "./components/Navbar.jsx";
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
    <div>
     <Navbar onResumeClick={handleReset} />

      {error && (
        <div className="alert alert-danger mx-auto mt-4 mb-0" style={{ maxWidth: 640 }}>
          {error}
        </div>
      )}

      {analysis ? (
        <div className="py-5 px-3">
          <ResultsDashboard analysis={analysis} onReset={handleReset} />
        </div>
      ) : (
        <UploadForm onSubmit={handleSubmit} loading={loading} />
      )}
    </div>
  );
}
