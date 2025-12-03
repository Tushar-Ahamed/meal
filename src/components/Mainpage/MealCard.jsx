import { useState } from "react";

function MealCard({ meal }) {
  const [showRecipe, setShowRecipe] = useState(false);

  // Collect ingredients
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim() !== "") {
      ingredients.push(`${ing} - ${measure}`);
    }
  }

  return (
    <div className="meal-card">
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h3>{meal.strMeal}</h3>

      <button onClick={() => setShowRecipe(!showRecipe)}>
        {showRecipe ? "Hide Recipe" : "View Recipe"}
      </button>

      {showRecipe && (
        <div className="recipe">
          <h4>Ingredients</h4>
          <ul>
            {ingredients.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h4>Instructions</h4>
          <p>{meal.strInstructions}</p>
        </div>
      )}
    </div>
  );
}

export default MealCard;
