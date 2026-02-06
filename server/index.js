import express from "express";
import cors from "cors";
import { generateRecommendation } from "./recommendationEngine.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "nutrition-recommendation-api" });
});

app.post("/api/recommend", (req, res) => {
  try {
    const { age, height, weight, goal, dietaryPreference } = req.body;
    if (!height || !weight) {
      return res.status(400).json({
        error: "Missing required fields",
        message: "Please provide height (cm) and weight (kg).",
      });
    }
    const result = generateRecommendation({
      age: age || 25,
      height: Number(height),
      weight: Number(weight),
      goal: goal || "general_health",
      dietaryPreference: dietaryPreference || "veg",
    });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Recommendation failed", message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
