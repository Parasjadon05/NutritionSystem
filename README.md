# AI-Based Nutrition Recommendation System

An AI-based nutrition recommendation system that provides **personalized diet plans** based on user health goals, BMI, and dietary preferences. The system focuses on **Indian food items** and uses a **hybrid approach** combining rule-based logic and machine learning for accurate recommendations, with **explainable AI** outputs to build user trust.

---

## Uniqueness of the Web-Based System (5 Points)

1. **Fully Web-Based AI Nutrition Recommendation System**  
   The system is developed entirely as a web application. Users access personalized nutrition recommendations through a browser without installing any mobile application.

2. **Real-Time Nutrition Recommendation Through Web Forms**  
   User health details (age, height, weight, dietary goals) are collected via a web interface and processed in real time to generate instant nutrition recommendations.

3. **Indian Diet-Centric Web Recommendation Model**  
   Unlike generic web nutrition platforms, the system focuses on Indian dietary patterns and commonly consumed Indian food items.

4. **Explainable AI Output on Web Interface**  
   Along with diet recommendations, the web application displays simple explanations on the same page so users understand the reasoning behind the suggested nutrition plan.

5. **Lightweight Backend for Easy Web Deployment**  
   The system uses a lightweight backend architecture suitable for web deployment—easy to host, maintain, and extend without complex infrastructure or hardware dependencies.

---

## Project Structure

```
├── client/     # Frontend (web UI, forms, explainable AI display)
├── server/     # Backend (API, ML/rules, Indian food data)
└── README.md
```

- **client/** — Web frontend: forms for health details, real-time recommendations, and explainable AI output.
- **server/** — Lightweight backend: APIs, recommendation logic (rule-based + ML), Indian food database.

---

## Tech Stack (Suggested)

- **Client:** React / Next.js or vanilla HTML/CSS/JS
- **Server:** Node.js (Express) or Python (Flask/FastAPI)
- **ML/Logic:** Python for ML models; rule-based engine for BMI, goals, and Indian diet mapping

---

## Getting Started

1. Set up and run the **server** (see `server/README.md`).
2. Set up and run the **client** (see `client/README.md`).
3. Open the web app, enter health details and goals, and view personalized Indian diet recommendations with explanations.
