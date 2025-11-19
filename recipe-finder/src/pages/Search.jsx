import React, { useState } from 'react'
import { searchMeals } from '../api'
import RecipeCard from '../components/RecipeCard'
import RandomRecipe from "../components/RandomRecipe";

export default function Search(){
    const [q, setQ] = useState('')
    const [results, setResults] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    // --- Асинхронна функція пошуку рецептів по назві з API ---
    async function doSearch(e){
        e && e.preventDefault()
        setError(null)
        setLoading(true)
        try{
            const meals = await searchMeals(q || 'a')
            setResults(meals)
        }
        catch(err){ setError(err.message) }
        finally{ setLoading(false) }
    }

    return (
        <div>
            <h2 className='title-page'>Search for recipes</h2>
            {/* --- Поле введення та кнопка для пошуку рецептів --- */}
            <form onSubmit={doSearch} className='search-input-container'>
                <input className="input" value={q} onChange={e=>setQ(e.target.value)} placeholder="For example: chicken, beef, soup" />
                <button className="button">Search</button>
            </form>

            {loading && <p>Loading...</p>}
            {error && <p className="small">Error: {error}</p>}

            <div className="grid">
                {results.map(m => <RecipeCard key={m.idMeal} meal={m} />)}
            </div>
            {/* --- Блок випадкових рецептів під результатами пошуку --- */}
            <RandomRecipe />
        </div>
    )
}