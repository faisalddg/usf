import { Link } from 'react-router-dom';
import Navigation from './Navigation';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header-top">
          <Link to="/" className="logo">
            <img 
              src="/jysk-logo.png" 
              alt="JYSK" 
              className="logo-image"
            />
          </Link>

          <div className="header-actions">
            <button className="action-button" aria-label="Favoritter">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              <span className="action-text">Favoritter</span>
            </button>

            <button className="action-button" aria-label="Log ind">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <span className="action-text">Log ind</span>
            </button>

            <button className="action-button cart-button" aria-label="Din kurv">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              <span className="action-text">Din kurv</span>
              <span className="cart-count">0</span>
            </button>
          </div>
        </div>

        <Navigation />
      </div>
    </header>
  );
}

export default Header;
