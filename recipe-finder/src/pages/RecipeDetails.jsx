import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { lookupMeal } from '../api'
import { useFavorites } from '../context/FavoritesContext'
import YouTubePlayer from "../components/YouTubePlayer"

export default function RecipeDetails(){
    // --- Беремо id рецепту з URL ---
    const { id } = useParams()
    const [meal, setMeal] = useState(null)
    const [loading, setLoading] = useState(true)
    const { addShoppingItem, toggleFavorite, favorites } = useFavorites()

    // --- Завантажуємо деталі рецепту по id з API при зміні id ---
    useEffect(()=>{
        setLoading(true)
        lookupMeal(id).then(m=>setMeal(m)).catch(()=>{}).finally(()=>setLoading(false))
    },[id])

    if (loading) return <p>Loading...</p>
    if (!meal) return <p>Recipe not found</p>

    // --- Перевіряємо, чи цей рецепт вже в обраному ---
    const isFav = favorites.find(r => r.idMeal === meal.idMeal)

    // --- Додає всі інгредієнти з рецепту у список покупок ---
    function addAllIngredients(){
        for (let i=1;i<=20;i++){
            const ing = meal[`strIngredient${i}`]
            const measure = meal[`strMeasure${i}`]
            if (ing && ing.trim()) addShoppingItem(`${ing} ${measure || ''}`.trim())
        }
    }

    return (
        <div>
            <h2 className='title-page'>{meal.strMeal}</h2>
            
            <div className='details-fst-container'>
                <div className="details-img-wrapper">
                    <div className='details-img-cont'><img src={meal.strMealThumb} alt="" className="details-img" /></div>
                    <p className="small">{meal.strArea} · {meal.strCategory}</p>
                </div>

                <div className='details-right-cont'>
                    <div className='btn-det-cont'>
                        <button className="button btn-details-round btn-det-alt" onClick={()=>toggleFavorite(meal)}>{isFav? 'Видалити з обраного' : 'Додати в обране'}</button>
                        <button className="button btn-details-round" onClick={addAllIngredients}>Add ingredients to the list</button>
                    </div>

                    <h3 className='details-sec-title'>Ingredients</h3>
                    <ul className='det-ul'>
                        {Array.from({length:20}).map((_,i)=>{
                            const name = meal[`strIngredient${i+1}`]
                            const m = meal[`strMeasure${i+1}`]
                            if(!name) return null
                            return <li key={i}>{name} — {m}</li>
                        })}
                    </ul>
                </div>
            </div>

            <h3 className='details-sec-title'>Preparation</h3>
            <p className='details-description'>{meal.strInstructions}</p>

            {/* --- Вставляємо відео YouTube, якщо воно є у рецепті --- */}
            {meal.strYoutube && (
                <>
                    <h3 className='details-sec-title'>Video</h3>
                    <YouTubePlayer url={meal.strYoutube} />
                </>
            )}
        </div>
    )
}