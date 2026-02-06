import { useState } from "react";
import "./RecommendationForm.css";

const GOALS = [
  { value: "general_health", label: "General health" },
  { value: "weight_loss", label: "Weight loss" },
  { value: "weight_gain", label: "Weight gain" },
  { value: "maintain", label: "Maintain weight" },
  { value: "muscle_build", label: "Build muscle" },
];

const PREFERENCES = [
  { value: "veg", label: "Vegetarian" },
  { value: "vegan", label: "Vegan" },
  { value: "non-veg", label: "Non-vegetarian" },
];

export function RecommendationForm({ onSubmit, disabled }) {
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [goal, setGoal] = useState("general_health");
  const [dietaryPreference, setDietaryPreference] = useState("veg");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      age: age ? Number(age) : 25,
      height: Number(height),
      weight: Number(weight),
      goal,
      dietaryPreference,
    });
  };

  return (
    <form className="recommendation-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="field">
          <span>Age (years)</span>
          <input
            type="number"
            min="10"
            max="100"
            placeholder="25"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </label>
        <label className="field">
          <span>Height (cm)</span>
          <input
            type="number"
            min="100"
            max="250"
            placeholder="170"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            required
          />
        </label>
        <label className="field">
          <span>Weight (kg)</span>
          <input
            type="number"
            min="30"
            max="300"
            step="0.5"
            placeholder="70"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            required
          />
        </label>
      </div>
      <label className="field field-full">
        <span>Dietary goal</span>
        <select value={goal} onChange={(e) => setGoal(e.target.value)}>
          {GOALS.map((g) => (
            <option key={g.value} value={g.value}>{g.label}</option>
          ))}
        </select>
      </label>
      <label className="field field-full">
        <span>Dietary preference</span>
        <select value={dietaryPreference} onChange={(e) => setDietaryPreference(e.target.value)}>
          {PREFERENCES.map((p) => (
            <option key={p.value} value={p.value}>{p.label}</option>
          ))}
        </select>
      </label>
      <button type="submit" className="submit-btn" disabled={disabled}>
        Get my nutrition plan
      </button>
    </form>
  );
}
