import { Link } from 'react-router-dom';
import './NotFoundPage.css';

function NotFoundPage() {
  return (
    <div className="not-found-page">
      <div className="container">
        <div className="not-found-content">
          <h1>404</h1>
          <h2>Siden blev ikke fundet</h2>
          <p>Beklager, den side du leder efter eksisterer ikke.</p>
          <Link to="/" className="home-link">
            Gå til forsiden
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
