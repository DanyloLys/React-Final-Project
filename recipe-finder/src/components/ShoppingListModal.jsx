import React, { useState } from 'react'
import Modal from './Modal'
import { useFavorites } from '../context/FavoritesContext'

export default function ShoppingListModal({ open, onClose }){
    const { shopping, removeShoppingItem, clearShopping, favorites, addShoppingItem } = useFavorites()
    // --- Локальний стан для кастомного пункту списку покупок ---
    const [custom, setCustom] = useState('')

    // --- Додаємо всі інгредієнти з рецепту до списку покупок ---
    function addFromRecipe(recipe){
        for (let i=1;i<=20;i++){
            const ing = recipe[`strIngredient${i}`]
            const measure = recipe[`strMeasure${i}`]
            if (ing && ing.trim()) addShoppingItem(`${ing} ${measure || ''}`.trim())
        }
    }

    return (
        <Modal open={open} onClose={onClose}>
            <h3 className='shop-list-title'>Shopping list</h3>

            {/* --- Додаємо власний пункт у список покупок --- */}
            <div style={{display:'flex',gap:8,marginBottom:20}}>
                <input value={custom} onChange={e=>setCustom(e.target.value)} className="input" placeholder="Add your item" />
                <button className="button" onClick={()=>{ if(custom.trim()){ addShoppingItem(custom.trim()); setCustom('') }}}>Додати</button>
            </div>

            {/* --- Кнопки для швидкого додавання інгредієнтів з обраних рецептів --- */}
            <div style={{marginBottom:12}}>
                <strong className='shop-list-sec-title'>Quickly add ingredients from Favorites</strong>
                <div className='fav-wall'>
                    {favorites.map(f => (
                        <button key={f.idMeal} className="small fav-wall-btn" onClick={()=>addFromRecipe(f)}>{f.strMeal}</button>
                    ))}
                </div>
            </div>

            {/* --- Список поточних покупок з кнопками видалення --- */}
            <ul>
                {shopping.map((s,i)=> (
                    <li key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'6px 0'}}>
                        <span>{s}</span>
                        <button onClick={()=>removeShoppingItem(i)} className="small shop-del-item-btn">Remove</button>
                    </li>
                ))}
            </ul>

            {/* --- Кнопка очищення всього списку покупок --- */}
            <div style={{marginTop:12}}>
                <button className="button shop-clear-btn" onClick={clearShopping}>Clear</button>
            </div>
        </Modal>
    )
}