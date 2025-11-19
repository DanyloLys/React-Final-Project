import React, { useEffect, useState } from "react"
import RecipeCard from "../components/RecipeCard"
import { randomMeals } from "../api"

export default function AllRecipes() {
  // --- Стани: список рецептів, індикатор завантаження, лічильник завантажених ---
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(false)
  const [loadedCount, setLoadedCount] = useState(0)
  const BATCH_SIZE = 12

  // --- Завантажуємо наступну порцію рецептів з API ---
  const loadMoreMeals = async () => {
    setLoading(true)
    const result = []
    for (let i = 0; i < BATCH_SIZE; i++) {
      const r = await randomMeals()
      if (r.length > 0) result.push(r[0])
    }
    setMeals(prev => [...prev, ...result])
    setLoadedCount(prev => prev + result.length)
    setLoading(false)
  }

  // --- Завантажуємо перші 12 рецептів при першому рендері ---
  useEffect(() => {
    loadMoreMeals()
  }, [])

  return (
    <div>
      <h2 className='title-page'>All recipes</h2>
      <div className="grid">
        {meals.map(m => <RecipeCard key={m.idMeal} meal={m} />)}
      </div>

      {loading && <p>Loading...</p>}

      {!loading && (
        // --- Кнопка підвантаження наступної порції рецептів ---
        <button className="button btn-all-next" onClick={loadMoreMeals} style={{ marginTop: "20px" }}>
          Next
        </button>
      )}
    </div>
  )
}