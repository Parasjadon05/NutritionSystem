# Server — Backend

Lightweight backend for the **AI-Based Nutrition Recommendation System**.

## Responsibilities

- REST API to receive user health data (age, height, weight, goals).
- BMI calculation and goal-based logic.
- Hybrid recommendation engine: rule-based + machine learning.
- Indian food database and diet-centric recommendation model.
- Explainable AI: generate reasons for each recommendation for the web interface.
- Easy to host and deploy (minimal infrastructure).

## Setup

```bash
cd server
npm install
npm start
```

API runs at `http://localhost:4000`. Use `POST /api/recommend` with body: `{ age, height, weight, goal, dietaryPreference }`.
