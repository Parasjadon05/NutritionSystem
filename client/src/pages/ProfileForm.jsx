import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ProfileForm({ user }) {
  const navigate = useNavigate();
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [goal, setGoal] = useState('general_health');
  const [dietaryPreference, setDietaryPreference] = useState('veg');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const res = await fetch('/api/user/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ height, weight, goal, dietaryPreference }),
    });
    const json = await res.json();
    if (res.ok) {
      navigate('/dashboard');
    } else {
      setError(json.error || 'Failed to save profile');
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Complete your profile</h1>
        <p className="tagline">Tell us once so we can personalise recommendations</p>
      </header>
      <main className="main">
        <form className="recommendation-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label className="field">
              <span>Height (cm)</span>
              <input type="number" required value={height} onChange={(e)=>setHeight(e.target.value)} />
            </label>
            <label className="field">
              <span>Weight (kg)</span>
              <input type="number" required value={weight} onChange={(e)=>setWeight(e.target.value)} />
            </label>
          </div>
          <label className="field field-full">
            <span>Dietary goal</span>
            <select value={goal} onChange={(e)=>setGoal(e.target.value)}>
              <option value="general_health">General health</option>
              <option value="weight_loss">Weight loss</option>
              <option value="weight_gain">Weight gain</option>
              <option value="maintain">Maintain weight</option>
              <option value="muscle_build">Build muscle</option>
            </select>
          </label>
          <label className="field field-full">
            <span>Dietary preference</span>
            <select value={dietaryPreference} onChange={(e)=>setDietaryPreference(e.target.value)}>
              <option value="veg">Vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="non-veg">Non-vegetarian</option>
            </select>
          </label>
          {error && <div className="error">{error}</div>}
          <button className="submit-btn" type="submit">Save profile</button>
        </form>
      </main>
    </div>
  );
}

