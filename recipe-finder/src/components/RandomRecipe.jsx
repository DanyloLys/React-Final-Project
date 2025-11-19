import { useEffect, useState } from "react";
import RecipeCard from "./RecipeCard";

export default function RandomRecipe() {
  // --- Стани: випадкові рецепти і індикатор завантаження ---
  const [randomMeals, setRandomMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRandomMeals = async () => {
    setLoading(true);

    // --- Робимо 3 паралельні запити до API для випадкових рецептів ---
    const promises = [
      fetch("https://www.themealdb.com/api/json/v1/1/random.php"),
      fetch("https://www.themealdb.com/api/json/v1/1/random.php"),
      fetch("https://www.themealdb.com/api/json/v1/1/random.php"),
    ];

    const results = await Promise.all(promises);
    const mealsData = await Promise.all(results.map(r => r.json()));

    const meals = mealsData.map(m => m.meals[0]);
    // --- Зберігаємо отримані рецепти в стан і знімаємо loading ---
    setRandomMeals(meals);
    setLoading(false);
  };

  useEffect(() => {
    fetchRandomMeals();
  }, []);

  return (
    <div style={{ marginTop: "40px" }}>
      <div className="random-top-container">
        <h2>Випадкові страви</h2>
        {/* --- Кнопка повторного запиту випадкових рецептів --- */}
        <button className="button button-rnd" onClick={fetchRandomMeals}>Random</button>
      </div>
      
      {/* --- Показуємо текст "Завантаження..." під час fetch --- */}
      {loading && <p>Loading...</p>}

      <div className="grid">
        {randomMeals.map(meal => (
          <RecipeCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
}