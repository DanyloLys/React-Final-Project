import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { FavoritesProvider } from './context/FavoritesContext'
import './style.css'

// --- Точка входу в додаток, обгортки для маршрутизації та глобального контексту ---
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* --- Включає маршрутизацію для всіх компонентів додатку --- */}
    <BrowserRouter>
      {/* --- Забезпечує доступ до контексту обраних рецептів та списку покупок для всього додатку --- */}
      <FavoritesProvider>
        {/* --- Основний компонент додатку з Header, Routes і модалкою --- */}
        <App />
      </FavoritesProvider>
    </BrowserRouter>
  </React.StrictMode>
)