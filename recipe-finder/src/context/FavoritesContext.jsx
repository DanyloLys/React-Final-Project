import React, { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

// --- Створюємо контекст для обраних рецептів та списку покупок ---
const FavoritesContext = createContext()

export function FavoritesProvider({ children }) {
    // --- Використовуємо кастомний хук для збереження стану в localStorage ---
    const [favorites, setFavorites] = useLocalStorage('rf:favorites', [])
    const [shopping, setShopping] = useLocalStorage('rf:shopping', [])

    // --- Методи для додавання/видалення/перемикання рецепту в обране ---
    function addFavorite(recipe) {
        if (!favorites.find(r => r.idMeal === recipe.idMeal)) {
            setFavorites([recipe, ...favorites])
        }
    }
    function removeFavorite(id) {
        setFavorites(favorites.filter(r => r.idMeal !== id))
    }
    function toggleFavorite(recipe) {
        if (favorites.find(r => r.idMeal === recipe.idMeal)) removeFavorite(recipe.idMeal)
        else addFavorite(recipe)
    }

    // --- Методи для керування списком покупок ---
    function addShoppingItem(item) {
        setShopping(prev => [...prev, item])
    }
    function removeShoppingItem(index) {
        setShopping(prev => prev.filter((_,i) => i!==index))
    }
    function clearShopping() { setShopping([]) }

    return (
        // --- Обгортаємо додаток провайдером, передаємо стани та методи через value ---
        <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, toggleFavorite, shopping, addShoppingItem, removeShoppingItem, clearShopping }}>
            {children}
        </FavoritesContext.Provider>
    )
}

// --- Хук для зручного доступу до контексту з будь-якого компоненту ---
export function useFavorites() { return useContext(FavoritesContext) }