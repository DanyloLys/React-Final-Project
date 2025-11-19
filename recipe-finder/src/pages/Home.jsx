import React from 'react'
import { Link } from 'react-router-dom'
import { FiSearch, FiStar, FiShoppingCart } from 'react-icons/fi'

export default function Home() {
    return (
        <div className="home-page">

            {/* Hero секція */}
            <section className="home-hero">
                <div className="hero-content">
                    <h1 className='home-title'>Recipe Finder</h1>
                    <p className="hero-sub">
                        When you don't know what to cook, we'll find the answer.<br/>
                        One click and you already have a new recipe.
                    </p>
                    <Link to="/search" className="button hero-btn">
                        Start search
                    </Link>
                </div>
            </section>

            {/* Блок із перевагами */}
            <section className="features">
                <div className="feature-item">
                    <h3 className='home-grid-title'>
                    <FiSearch color="black" size={24} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
                        Search
                    </h3>
                    <p>Find recipes by name and discover new dishes every day.</p>
                </div>

                <div className="feature-item">
                    <h3 className='home-grid-title'>
                    <FiStar color="black" size={24} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
                        Favorite
                    </h3>
                    <p>Save the best so you don't lose your favorite recipes.</p>
                </div>

                <div className="feature-item">
                    <h3 className='home-grid-title'>
                    <FiShoppingCart color="black" size={24} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
                        Shopping list
                    </h3>
                    <p>Collect ingredients with one click and don't forget anything at the store.</p>
                </div>
            </section>

            {/* Підказки */}
            <section className="tips">
                <p>Try "Search" or look in "Favorites" - your kitchen will become even more interesting.</p>
            </section>

        </div>
    );
}