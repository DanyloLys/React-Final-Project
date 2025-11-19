import React from 'react'
import { useFavorites } from '../context/FavoritesContext'
import RecipeCard from '../components/RecipeCard'

export default function Favorites(){
    // --- Отримуємо список обраних рецептів з контексту ---
    const { favorites } = useFavorites()
    return (
        <div>
            <h2 className='title-page'>Favorite</h2>
            {/* --- Якщо немає обраних, показуємо повідомлення, інакше рендеримо картки --- */}
            {favorites.length === 0 ? <p>No saved recipes yet</p> : (
                <div className="grid">
                    {favorites.map(f => <RecipeCard key={f.idMeal} meal={f} />)}
                </div>
            )}
        </div>
    )
}