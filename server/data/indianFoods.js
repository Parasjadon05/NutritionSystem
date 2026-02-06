/**
 * Indian food database with nutrition per 100g (approx).
 * Used for diet-centric recommendations.
 */
export const indianFoods = {
  breakfast: [
    { name: "Idli (2 pieces)", calories: 58, protein: 2, carbs: 12, fat: 0.4, fiber: 0.5, category: "veg", iron: 0.3 },
    { name: "Dosa (1 medium)", calories: 133, protein: 3, carbs: 25, fat: 2, fiber: 1, category: "veg", iron: 0.5 },
    { name: "Upma (1 bowl)", calories: 120, protein: 3, carbs: 22, fat: 2, fiber: 1.5, category: "veg", iron: 0.4 },
    { name: "Poha (1 bowl)", calories: 130, protein: 3, carbs: 28, fat: 2, fiber: 1, category: "veg", iron: 0.6 },
    { name: "Paratha (1 aloo)", calories: 180, protein: 4, carbs: 28, fat: 6, fiber: 2, category: "veg", iron: 0.5 },
    { name: "Paratha (1 plain)", calories: 140, protein: 4, carbs: 22, fat: 4, fiber: 1.5, category: "veg", iron: 0.4 },
    { name: "Oats with milk & nuts", calories: 220, protein: 8, carbs: 32, fat: 6, fiber: 4, category: "veg", iron: 1.2 },
    { name: "Pongal (1 bowl)", calories: 150, protein: 4, carbs: 26, fat: 3, fiber: 1.5, category: "veg", iron: 0.5 },
    { name: "Egg bhurji (1 serving)", calories: 180, protein: 14, carbs: 4, fat: 12, fiber: 0.5, category: "non-veg", iron: 1.5 },
    { name: "Besan chilla (2 pieces)", calories: 140, protein: 7, carbs: 18, fat: 4, fiber: 2, category: "veg", iron: 1 },
  ],
  lunch: [
    { name: "Dal + rice + sabzi", calories: 380, protein: 14, carbs: 62, fat: 8, fiber: 6, category: "veg", iron: 3 },
    { name: "Roti (2) + dal + palak", calories: 320, protein: 14, carbs: 48, fat: 8, fiber: 5, category: "veg", iron: 4 },
    { name: "Rajma chawal (1 plate)", calories: 420, protein: 16, carbs: 68, fat: 10, fiber: 8, category: "veg", iron: 4 },
    { name: "Chole bhature (1 bhatura)", calories: 450, protein: 12, carbs: 58, fat: 20, fiber: 6, category: "veg", iron: 2.5 },
    { name: "Chole with 2 roti", calories: 380, protein: 14, carbs: 52, fat: 12, fiber: 8, category: "veg", iron: 3.5 },
    { name: "Kadhi chawal (1 plate)", calories: 350, protein: 10, carbs: 58, fat: 10, fiber: 4, category: "veg", iron: 1.5 },
    { name: "Fish curry + rice", calories: 400, protein: 28, carbs: 48, fat: 12, fiber: 2, category: "non-veg", iron: 2 },
    { name: "Chicken curry + 2 roti", calories: 420, protein: 32, carbs: 38, fat: 18, fiber: 3, category: "non-veg", iron: 2.5 },
    { name: "Egg curry + rice", calories: 380, protein: 22, carbs: 52, fat: 12, fiber: 2, category: "non-veg", iron: 2.5 },
    { name: "Sambar rice (1 plate)", calories: 320, protein: 10, carbs: 58, fat: 6, fiber: 6, category: "veg", iron: 2 },
    { name: "Biryani (veg, 1 plate)", calories: 380, protein: 10, carbs: 58, fat: 14, fiber: 4, category: "veg", iron: 2 },
    { name: "Biryani (chicken, 1 plate)", calories: 480, protein: 28, carbs: 52, fat: 20, fiber: 3, category: "non-veg", iron: 2.5 },
  ],
  dinner: [
    { name: "Dal + 2 roti + sabzi", calories: 340, protein: 14, carbs: 48, fat: 8, fiber: 6, category: "veg", iron: 3 },
    { name: "Khichdi (1 bowl) + curd", calories: 300, protein: 10, carbs: 52, fat: 6, fiber: 4, category: "veg", iron: 2 },
    { name: "Chapati (2) + bhindi", calories: 280, protein: 8, carbs: 42, fat: 8, fiber: 5, category: "veg", iron: 2.5 },
    { name: "Grilled chicken + salad", calories: 320, protein: 36, carbs: 8, fat: 16, fiber: 2, category: "non-veg", iron: 2 },
    { name: "Paneer sabzi + 2 roti", calories: 380, protein: 18, carbs: 42, fat: 16, fiber: 4, category: "veg", iron: 2 },
    { name: "Dahi chawal (1 plate)", calories: 320, protein: 10, carbs: 58, fat: 6, fiber: 2, category: "veg", iron: 0.8 },
    { name: "Moong dal + roti", calories: 300, protein: 14, carbs: 42, fat: 6, fiber: 6, category: "veg", iron: 3 },
    { name: "Fish fry + vegetables", calories: 340, protein: 30, carbs: 18, fat: 18, fiber: 3, category: "non-veg", iron: 1.5 },
  ],
  snacks: [
    { name: "Fruit (apple/banana)", calories: 90, protein: 0.5, carbs: 22, fat: 0.3, fiber: 2, category: "veg", iron: 0.3 },
    { name: "Handful of nuts", calories: 160, protein: 6, carbs: 6, fat: 14, fiber: 2, category: "veg", iron: 1 },
    { name: "Curd (1 bowl)", calories: 80, protein: 5, carbs: 8, fat: 3, fiber: 0, category: "veg", iron: 0.1 },
    { name: "Chai with biscuits (2)", calories: 120, protein: 2, carbs: 18, fat: 4, fiber: 0.5, category: "veg", iron: 0.2 },
    { name: "Sprouts (1 bowl)", calories: 100, protein: 8, carbs: 16, fat: 1, fiber: 4, category: "veg", iron: 2 },
    { name: "Pav bhaji (1 plate)", calories: 350, protein: 8, carbs: 48, fat: 14, fiber: 4, category: "veg", iron: 2 },
    { name: "Samosa (1)", calories: 260, protein: 4, carbs: 28, fat: 14, fiber: 2, category: "veg", iron: 1 },
    { name: "Pakora (2 pieces)", calories: 180, protein: 4, carbs: 22, fat: 8, fiber: 2, category: "veg", iron: 0.8 },
    { name: "Boiled egg (1)", calories: 78, protein: 6, carbs: 0.5, fat: 5, fiber: 0, category: "non-veg", iron: 0.6 },
  ],
};
