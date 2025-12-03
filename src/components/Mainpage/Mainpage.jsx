import { useEffect, useState } from "react";
import "./Mainpage.css";
import MealCard from "./MealCard";

function Mainpage() {
  const [search, setSearch] = useState("chicken");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!search) return;
    setLoading(true);
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
      .then((res) => res.json())
      .then((data) => {
        setMeals(data.meals || []);
        setLoading(false);
      });
  }, [search]);

  return (
    <div className="container">
      <h1>🍽 Meal Finder</h1>

      <input
        type="text"
        className="search"
        placeholder="Search for meals..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Loading...</p>}
      {!loading && meals.length === 0 && <p>No meals found ❌</p>}

      <div className="meal-grid">
        {meals.map((meal) => (
          <MealCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
}

export default Mainpage;
