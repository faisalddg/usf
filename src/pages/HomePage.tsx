import { Link } from 'react-router-dom';
import { useState } from 'react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import './HomePage.css';

function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Søger efter:', searchQuery);
  };

  // Vælg 8 tilfældige produkter til forsiden
  const featuredProducts = PRODUCTS.slice(0, 8);

  return (
    <div className="home-page">
      <div className="container">
        <section className="hero">
          <h1>Velkommen til JYSK</h1>
          <p>Skandinavisk design til dit hjem</p>
          
          <form className="hero-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Søg efter vare, kategori, mærke"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="hero-search-input"
            />
            <button type="submit" className="hero-search-button">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              Søg
            </button>
          </form>
        </section>

        <section className="featured-products">
          <h2>Populære produkter</h2>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
        
        <section className="categories-section">
          <h2>Udforsk vores kategorier</h2>
          <div className="categories-grid">
            {CATEGORIES.map((category) => (
              <Link 
                key={category.id} 
                to={category.path} 
                className="category-card"
              >
                <h3>{category.name}</h3>
                <span className="arrow">→</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default HomePage;
