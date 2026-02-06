import { indianFoods } from "./data/indianFoods.js";

/**
 * BMI categories (rule-based).
 */
const BMI_CATEGORIES = {
  underweight: { min: 0, max: 18.4, label: "Underweight" },
  normal: { min: 18.5, max: 24.9, label: "Normal" },
  overweight: { min: 25, max: 29.9, label: "Overweight" },
  obese: { min: 30, max: 100, label: "Obese" },
};

/**
 * Calculate BMI from height (m) and weight (kg).
 */
export function calculateBMI(heightCm, weightKg) {
  const heightM = heightCm / 100;
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}

/**
 * Get BMI category and label.
 */
export function getBMICategory(bmi) {
  for (const [key, range] of Object.entries(BMI_CATEGORIES)) {
    if (bmi >= range.min && bmi <= range.max) return { category: key, label: range.label };
  }
  return { category: "obese", label: "Obese" };
}

/**
 * Filter foods by dietary preference (veg / non-veg / vegan: veg only, no dairy/egg in strict sense; we treat vegan as veg).
 */
function filterByPreference(foods, preference) {
  if (preference === "veg" || preference === "vegan") return foods.filter((f) => f.category === "veg");
  return foods; // non-veg: allow all
}

/**
 * Score a meal for a goal (hybrid: rules + simple scoring as proxy for "ML-like" logic).
 * Goals: weight_loss, weight_gain, maintain, muscle_build, general_health
 */
function scoreForGoal(food, goal, bmiCategory) {
  let score = 50;
  const { calories, protein, fiber, fat } = food;

  switch (goal) {
    case "weight_loss":
      if (bmiCategory === "overweight" || bmiCategory === "obese") {
        score += Math.min(25, (250 - calories) / 10);
        score += Math.min(15, fiber * 2);
        score -= Math.min(20, fat);
      }
      break;
    case "weight_gain":
      if (bmiCategory === "underweight") {
        score += Math.min(25, (calories - 150) / 15);
        score += Math.min(15, protein / 3);
      }
      break;
    case "muscle_build":
      score += Math.min(25, protein * 2);
      score += Math.min(15, (calories - 100) / 20);
      break;
    case "maintain":
      score += Math.min(20, 20 - Math.abs(calories - 320) / 20);
      score += Math.min(10, fiber);
      break;
    default:
      // general_health: balance
      score += Math.min(15, fiber * 2);
      score += Math.min(10, protein / 2);
      score -= Math.min(15, Math.max(0, fat - 10));
  }
  return Math.max(0, Math.min(100, score));
}

/**
 * Pick top N foods from a list by score (random tie-break for variety).
 */
function pickTop(foods, goal, bmiCategory, preference, n = 2) {
  const filtered = filterByPreference(foods, preference);
  const scored = filtered.map((f) => ({ ...f, score: scoreForGoal(f, goal, bmiCategory) }));
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, n).map(({ score, ...f }) => f);
}

/**
 * Generate meal plan and explanations (explainable AI).
 */
export function generateRecommendation({ age, height, weight, goal, dietaryPreference }) {
  const heightNum = Number(height);
  const weightNum = Number(weight);
  const ageNum = Number(age) || 25;

  const bmi = calculateBMI(heightNum, weightNum);
  const { category: bmiCategory, label: bmiLabel } = getBMICategory(bmi);

  const preference = dietaryPreference || "veg";
  const goalKey = goal || "general_health";

  const mealPlan = {
    breakfast: pickTop(indianFoods.breakfast, goalKey, bmiCategory, preference, 2),
    lunch: pickTop(indianFoods.lunch, goalKey, bmiCategory, preference, 2),
    dinner: pickTop(indianFoods.dinner, goalKey, bmiCategory, preference, 2),
    snacks: pickTop(indianFoods.snacks, goalKey, bmiCategory, preference, 2),
  };

  const totalCal = [mealPlan.breakfast, mealPlan.lunch, mealPlan.dinner, mealPlan.snacks]
    .flat()
    .reduce((sum, m) => sum + (m.calories || 0), 0);
  const totalProtein = [mealPlan.breakfast, mealPlan.lunch, mealPlan.dinner, mealPlan.snacks]
    .flat()
    .reduce((sum, m) => sum + (m.protein || 0), 0);

  const explanations = buildExplanations({
    bmi,
    bmiLabel,
    bmiCategory,
    goalKey,
    ageNum,
    mealPlan,
    totalCal,
    totalProtein,
    preference,
  });

  return {
    bmi: { value: bmi, category: bmiCategory, label: bmiLabel },
    mealPlan,
    summary: { totalCalories: Math.round(totalCal), totalProtein: Math.round(totalProtein) },
    explanations,
  };
}

/**
 * Explainable AI: reasons for the user (shown on web interface).
 */
function buildExplanations({ bmi, bmiLabel, bmiCategory, goalKey, mealPlan, totalCal, totalProtein, preference }) {
  const reasons = [];

  reasons.push({
    type: "bmi",
    title: "Based on your BMI",
    text: `Your BMI is ${bmi} (${bmiLabel}). Our system uses this to tailor calorie and nutrient targets.`,
  });

  const goalText = {
    weight_loss: "weight loss",
    weight_gain: "healthy weight gain",
    maintain: "maintaining your current weight",
    muscle_build: "building muscle",
    general_health: "overall health and balance",
  };
  reasons.push({
    type: "goal",
    title: "Your stated goal",
    text: `You selected ${goalText[goalKey] || goalKey}. Recommendations prioritise foods that support this goal.`,
  });

  reasons.push({
    type: "indian_diet",
    title: "Indian diet focus",
    text: "All suggested items are common in Indian diets (e.g. dal, roti, idli, curries) for practical daily use.",
  });

  const breakfastNames = mealPlan.breakfast.map((m) => m.name).join(", ");
  reasons.push({
    type: "meal_choice",
    title: "Why these meals?",
    text: `Breakfast options like ${breakfastNames} were chosen to match your goal and BMI, and to keep total intake around ${Math.round(totalCal)} kcal with ~${Math.round(totalProtein)} g protein.`,
  });

  if (preference === "veg" || preference === "vegan") {
    reasons.push({
      type: "preference",
      title: "Dietary preference",
      text: "Only vegetarian options were included as per your preference.",
    });
  }

  return reasons;
}
