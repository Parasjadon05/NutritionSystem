import express from "express";
import cors from "cors";
import session from "express-session";
import passport from "passport";
import dotenv from "dotenv";
import authRouter, { configurePassport } from "./auth.js";
import { generateRecommendation } from "./recommendationEngine.js";
import { getUser, upsertUser } from "./userStore.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json());

// Session for authentication
app.use(session({
  secret: process.env.SESSION_SECRET || "change-me",
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, httpOnly: true, sameSite: 'lax' },
}));

// Passport setup
app.use(passport.initialize());
app.use(passport.session());
configurePassport({
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
  CLIENT_URL,
});

// Auth routes (/auth/google, /auth/google/callback, /auth/status, /auth/logout)
app.use('/auth', authRouter);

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

// User profile endpoints (one-time details)
app.get('/api/user/profile', (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'unauthenticated' });
  const user = getUser(req.user.id);
  // return profile fields if present
  const profile = {
    id: user.id,
    displayName: user.displayName,
    email: user.emails && user.emails[0] && user.emails[0].value,
    details: user.details || null,
  };
  res.json({ user: profile });
});

app.post('/api/user/profile', (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'unauthenticated' });
  const { height, weight, goal, dietaryPreference } = req.body;
  if (!height || !weight || !goal) return res.status(400).json({ error: 'missing_fields' });
  const updated = upsertUser(req.user.id, { details: { height, weight, goal, dietaryPreference } });
  res.json({ ok: true, user: { id: updated.id, details: updated.details } });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`); 
});
