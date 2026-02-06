import { useState } from "react";
import { RecommendationForm } from "./components/RecommendationForm";
import { RecommendationResult } from "./components/RecommendationResult";
import "./App.css";

const API_BASE = "/api";

export default function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (data) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch(`${API_BASE}/recommend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Request failed");
      setResult(json);
    } catch (err) {
      setError(err.message || "Could not get recommendations.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>AI Nutrition Recommendation</h1>
        <p className="tagline">Personalised Indian diet plans — real-time, explainable, web-based</p>
      </header>

      <main className="main">
        <RecommendationForm onSubmit={handleSubmit} disabled={loading} />
        {loading && <div className="loading">Generating your plan…</div>}
        {error && <div className="error" role="alert">{error}</div>}
        {result && <RecommendationResult data={result} />}
      </main>

      <footer className="footer">
        <span>Indian diet–centric • Explainable AI • Lightweight backend</span>
      </footer>
    </div>
  );
}
