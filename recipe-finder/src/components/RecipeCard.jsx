import React from 'react'
import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'

export default function RecipeCard({ meal }){
    const { toggleFavorite, favorites } = useFavorites()
    // --- Перевіряємо, чи знаходиться рецепт у обраному ---
    const isFav = favorites.find(r => r.idMeal === meal.idMeal)

    return (
        <div className="card">
            <div>
                <img src={meal.strMealThumb} alt={meal.strMeal} />
                <h4 className='card-tite'>{meal.strMeal}</h4>
                <p className="small">{meal.strArea} · {meal.strCategory}</p>
            </div>
            <div className='card-btn-container'>
                <Link to={`/recipe/${meal.idMeal}`} className="button button-more button-card">More</Link>
                {/* --- Додаємо або прибираємо рецепт з обраного --- */}
                <button className="button button-card" onClick={() => toggleFavorite(meal)}>{isFav? 'Remove' : 'Favorited'}</button>
            </div>
        </div>
    )
}