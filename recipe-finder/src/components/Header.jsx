import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiSearch, FiStar, FiFileText, FiShoppingCart } from 'react-icons/fi';

export default function Header({ onOpenShopping }) {
    // --- Header компонент з навігацією і кнопкою списку покупок ---
    return ( 
        <header className="header">
            <div className='container-header'>
                <div>
                    <Link to="/"><strong className='header-logo'><span className='header-logo-color'>Re</span>cipe <span className='header-logo-color'>Fin</span>der</strong></Link>
                </div>
                <nav class="header-menu">
                    <div class="header-menu-pages">
                        <NavLink to="/search" className="menu-item"><FiSearch color="black" /> Search</NavLink>
                        <NavLink to="/favorites" className="menu-item"><FiStar color="black" /> Favorite</NavLink>
                        <NavLink to="/all" className="menu-item"><FiFileText color="black" /> All recipes</NavLink>
                    </div>
                    {/* --- Кнопка відкриває модальне вікно зі списком покупок через колбек --- */}
                    <button className="button button-shop-list menu-item" onClick={onOpenShopping}>
                        <FiShoppingCart color="white" /> Shopping list
                    </button>
                </nav>
            </div>
        </header>
    )
}