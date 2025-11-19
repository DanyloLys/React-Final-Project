// --- Базова URL для API TheMealDB ---
const BASE = 'https://www.themealdb.com/api/json/v1/1'

// --- Повертає один випадковий рецепт з API ---
export async function randomMeals() {
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/random.php")
    const data = await res.json()
    return data.meals || []
}

// --- Пошук рецептів за назвою, повертає масив рецептів або порожній масив ---
export async function searchMeals(q) {
    const res = await fetch(`${BASE}/search.php?s=${encodeURIComponent(q)}`)
    if (!res.ok) throw new Error('Network error')
    const data = await res.json()
    return data.meals || []
}

// --- Повертає деталі конкретного рецепту по id або null якщо не знайдено ---
export async function lookupMeal(id) {
    const res = await fetch(`${BASE}/lookup.php?i=${id}`)
    if (!res.ok) throw new Error('Network error')
    const data = await res.json()
    return data.meals ? data.meals[0] : null
}