import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Header from '../components/Header'

describe('Header', () => {
  it('рендерить логотип і навігацію', () => {
    render(
      <MemoryRouter>
        <Header onOpenShopping={vi.fn()} />
      </MemoryRouter>
    )

    // Логотип
    expect(document.querySelector('.header-logo')).toBeInTheDocument()
    
    // Меню
    expect(screen.getByText(/Search/i)).toBeInTheDocument()
    expect(screen.getByText(/Favorite/i)).toBeInTheDocument()
    expect(screen.getByText(/All recipes/i)).toBeInTheDocument()
  })

  it('викликає onOpenShopping при натисканні кнопки Shopping list', () => {
    const onOpenShopping = vi.fn()
    render(
      <MemoryRouter>
        <Header onOpenShopping={onOpenShopping} />
      </MemoryRouter>
    )

    const button = screen.getByText(/Shopping list/i)
    fireEvent.click(button)
    expect(onOpenShopping).toHaveBeenCalled()
  })

  it('посилання ведуть на правильні маршрути', () => {
    render(
      <MemoryRouter>
        <Header onOpenShopping={vi.fn()} />
      </MemoryRouter>
    )

    expect(screen.getByText(/Search/i).closest('a')).toHaveAttribute('href', '/search')
    expect(screen.getByText(/Favorite/i).closest('a')).toHaveAttribute('href', '/favorites')
    expect(screen.getByText(/All recipes/i).closest('a')).toHaveAttribute('href', '/all')
  })
})