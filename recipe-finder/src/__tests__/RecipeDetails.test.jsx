import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import RecipeDetails from '../pages/RecipeDetails'

// --- Моки ---
const mockMeal = {
  idMeal: '123',
  strMeal: 'Test Meal',
  strMealThumb: 'https://example.com/test.jpg',
  strArea: 'Italian',
  strCategory: 'Main Course',
  strInstructions: 'Test instructions',
  strYoutube: 'https://youtube.com/test',
  strIngredient1: 'Ingredient 1',
  strMeasure1: '100g',
}

vi.mock('../api', () => ({
  lookupMeal: vi.fn(() => Promise.resolve(mockMeal)),
}))

const mockAddShoppingItem = vi.fn()
const mockToggleFavorite = vi.fn()
const mockFavorites = []

vi.mock('../context/FavoritesContext', () => ({
  useFavorites: () => ({
    addShoppingItem: mockAddShoppingItem,
    toggleFavorite: mockToggleFavorite,
    favorites: mockFavorites,
  }),
}))

vi.mock('../components/YouTubePlayer', () => ({
  default: ({ url }) => <div>Mock YouTube: {url}</div>
}))

describe('RecipeDetails', () => {
  it('показує Loading і потім деталі рецепту', async () => {
    render(
      <MemoryRouter initialEntries={['/recipe/123']}>
        <Routes>
          <Route path="/recipe/:id" element={<RecipeDetails />} />
        </Routes>
      </MemoryRouter>
    )

    // Loading
    expect(screen.getByText(/Loading/i)).toBeInTheDocument()

    // Після завантаження
    await waitFor(() => expect(screen.getByText('Test Meal')).toBeInTheDocument())
    expect(screen.getByText(/Italian · Main Course/i)).toBeInTheDocument()
    expect(screen.getByText(/Test instructions/i)).toBeInTheDocument()
    expect(screen.getByText(/Ingredient 1 — 100g/i)).toBeInTheDocument()
    expect(screen.getByText(/Mock YouTube/i)).toBeInTheDocument()
  })

  it('додає рецепт в обране при натисканні кнопки', async () => {
    render(
      <MemoryRouter initialEntries={['/recipe/123']}>
        <Routes>
          <Route path="/recipe/:id" element={<RecipeDetails />} />
        </Routes>
      </MemoryRouter>
    )

    await waitFor(() => screen.getByText(/Додати в обране/i))
    fireEvent.click(screen.getByText(/Додати в обране/i))
    expect(mockToggleFavorite).toHaveBeenCalledWith(mockMeal)
  })

  it('додає всі інгредієнти у список покупок', async () => {
    render(
      <MemoryRouter initialEntries={['/recipe/123']}>
        <Routes>
          <Route path="/recipe/:id" element={<RecipeDetails />} />
        </Routes>
      </MemoryRouter>
    )

    await waitFor(() => screen.getByText(/Add ingredients to the list/i))
    fireEvent.click(screen.getByText(/Add ingredients to the list/i))
    expect(mockAddShoppingItem).toHaveBeenCalledWith('Ingredient 1 100g')
  })
})