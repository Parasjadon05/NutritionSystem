import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Landing({ user }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user]);

  return (
    <div className="landing">
      <section className="hero">
        <h1>AI Nutrition Recommendation</h1>
        <p className="tagline">Personalised Indian diet plans — real-time, explainable, web-based</p>
        <div style={{ marginTop: 20 }}>
          <a className="cta" href="/auth/google">
            Register / Sign in with Google
          </a>
        </div>
      </section>
      <section className="features">
        <h2>Why this app?</h2>
        <ul>
          <li>Indian diet–centric recommendations</li>
          <li>Explainable AI: know why a meal was recommended</li>
          <li>Lightweight web deployment</li>
        </ul>
      </section>
    </div>
  );
}

