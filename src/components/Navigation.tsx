import { NavLink } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import './Navigation.css';

function Navigation() {
  return (
    <nav className="navigation">
      <ul className="nav-list">
        {CATEGORIES.map((category) => (
          <li key={category.id} className="nav-item">
            <NavLink 
              to={category.path} 
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              {category.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
