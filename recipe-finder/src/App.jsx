import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Search from './pages/Search'
import Favorites from './pages/Favorites'
import RecipeDetails from './pages/RecipeDetails'
import Header from './components/Header'
import ShoppingListModal from './components/ShoppingListModal'
import AllRecipes from './pages/AllRecipes'


export default function App() {
  // --- Стан для відкриття/закриття модального вікна списку покупок ---
  const [shoppingOpen, setShoppingOpen] = useState(false)

  return (
    <div className="app">
      {/* --- Передаємо колбек у Header, щоб кнопка відкривала модалку списку покупок --- */}
      <Header onOpenShopping={() => setShoppingOpen(true)} />

      <main className="container">
        {/* --- Налаштування маршрутизації за допомогою react-router-dom --- */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/all" element={<AllRecipes />} />
          <Route path="/recipe/:id" element={<RecipeDetails />} />
        </Routes>
      </main>

      {/* --- Модальне вікно списку покупок, відкривається/закривається через стан shoppingOpen --- */}
      <ShoppingListModal open={shoppingOpen} onClose={() => setShoppingOpen(false)} />
    </div>
  )
}