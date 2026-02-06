import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import { RecommendationForm } from "../components/RecommendationForm";
import { RecommendationResult } from "../components/RecommendationResult";

export default function Dashboard({ user }) {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!user) return;
    fetch("/api/user/profile", { credentials: "include" })
      .then((r) => r.json())
      .then((json) => {
        if (json.user && json.user.details) {
          setProfile(json.user.details);
        } else {
          navigate("/profile");
        }
      })
      .catch(() => navigate("/profile"));
  }, [user]);

  const handleSubmit = async (data) => {
    setResult(null);
    const res = await fetch("/api/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (res.ok) setResult(json);
  };

  if (!user) {
    return <div className="app"><p>Please sign in to view your dashboard.</p></div>;
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Welcome, {user.displayName || 'User'}</h1>
        <p className="tagline">Your personalised dashboard</p>
      </header>
      <main className="main">
        <section className="profile-summary">
          <h3>Your profile</h3>
          {profile ? (
            <div>
              <p>Height: {profile.height} cm</p>
              <p>Weight: {profile.weight} kg</p>
              <p>Goal: {profile.goal}</p>
              <p>Dietary preference: {profile.dietaryPreference}</p>
            </div>
          ) : (
            <p>Loading profile…</p>
          )}
        </section>

        <section style={{ marginTop: 20 }}>
          <h3>Get a plan</h3>
          <RecommendationForm onSubmit={handleSubmit} />
        </section>
        {result && <RecommendationResult data={result} />}
      </main>
    </div>
  );
}

