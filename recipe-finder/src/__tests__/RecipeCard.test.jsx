import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import RecipeCard from '../components/RecipeCard.jsx'

// --- Створимо мок для FavoritesContext ---
const mockToggleFavorite = vi.fn()
const mockFavorites = []

vi.mock('../context/FavoritesContext', () => ({
  useFavorites: () => ({
    toggleFavorite: mockToggleFavorite,
    favorites: mockFavorites,
  }),
}))

const sampleMeal = {
  idMeal: '123',
  strMeal: 'Test Meal',
  strMealThumb: 'https://example.com/test.jpg',
  strArea: 'Italian',
  strCategory: 'Main Course',
}

describe('RecipeCard', () => {
  beforeEach(() => {
    mockToggleFavorite.mockClear()
  })

  it('рендерить назву, зображення та інформацію про рецепт', () => {
    render(
      <MemoryRouter>
        <RecipeCard meal={sampleMeal} />
      </MemoryRouter>
    )

    expect(screen.getByText('Test Meal')).toBeInTheDocument()
    expect(screen.getByText('Italian · Main Course')).toBeInTheDocument()
    expect(screen.getByAltText('Test Meal')).toHaveAttribute('src', sampleMeal.strMealThumb)
  })

  it('відображає кнопку "Favorited", якщо рецепт не в обраному', () => {
    render(
      <MemoryRouter>
        <RecipeCard meal={sampleMeal} />
      </MemoryRouter>
    )

    expect(screen.getByText('Favorited')).toBeInTheDocument()
  })

  it('викликає toggleFavorite при натисканні кнопки', () => {
    render(
      <MemoryRouter>
        <RecipeCard meal={sampleMeal} />
      </MemoryRouter>
    )

    const button = screen.getByText('Favorited')
    fireEvent.click(button)
    expect(mockToggleFavorite).toHaveBeenCalledWith(sampleMeal)
  })

  it('відображає кнопку "Remove", якщо рецепт в обраному', () => {
    // Додаємо рецепт у favorites
    mockFavorites.push(sampleMeal)

    render(
      <MemoryRouter>
        <RecipeCard meal={sampleMeal} />
      </MemoryRouter>
    )

    expect(screen.getByText('Remove')).toBeInTheDocument()
    mockFavorites.pop() // прибираємо після тесту
  })

  it('має посилання на деталі рецепту', () => {
    render(
      <MemoryRouter>
        <RecipeCard meal={sampleMeal} />
      </MemoryRouter>
    )

    const link = screen.getByText('More')
    expect(link).toHaveAttribute('href', `/recipe/${sampleMeal.idMeal}`)
  })
})
