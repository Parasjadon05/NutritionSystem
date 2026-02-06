import "./RecommendationResult.css";

function MealCard({ title, items }) {
  return (
    <section className="meal-card">
      <h3 className="meal-title">{title}</h3>
      <ul className="meal-list">
        {items.map((item, i) => (
          <li key={i} className="meal-item">
            <span className="meal-name">{item.name}</span>
            <span className="meal-nutrition">
              {item.calories} kcal · P: {item.protein}g · C: {item.carbs}g · F: {item.fat}g
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RecommendationResult({ data }) {
  const { bmi, mealPlan, summary, explanations } = data;

  return (
    <div className="recommendation-result">
      <div className="bmi-badge">
        <span className="bmi-value">BMI {bmi.value}</span>
        <span className="bmi-label">{bmi.label}</span>
      </div>
      <p className="summary-line">
        Daily estimate: <strong>{summary.totalCalories} kcal</strong>, <strong>{summary.totalProtein} g</strong> protein
      </p>

      <div className="meal-plan">
        <MealCard title="Breakfast" items={mealPlan.breakfast} />
        <MealCard title="Lunch" items={mealPlan.lunch} />
        <MealCard title="Dinner" items={mealPlan.dinner} />
        <MealCard title="Snacks" items={mealPlan.snacks} />
      </div>

      <section className="explanations" aria-label="Why these recommendations">
        <h2 className="explanations-heading">Why this plan?</h2>
        <p className="explanations-intro">Our system explains each part of your recommendation so you can trust and follow it.</p>
        <ul className="explanations-list">
          {explanations.map((exp, i) => (
            <li key={i} className="explanation-item">
              <h4 className="explanation-title">{exp.title}</h4>
              <p className="explanation-text">{exp.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
