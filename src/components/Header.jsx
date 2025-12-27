import { useNavigate, useLocation } from 'react-router-dom';
import './Header.css';

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="site-header">
      <div className="header-container">
        <div className="logo" onClick={() => navigate('/')}>
          <span className="logo-text">CareerHub</span>
        </div>
        <nav className="header-nav">
          {location.pathname === '/' && (
            <button 
              className="nav-button"
              onClick={() => navigate('/job-seekers')}
            >
              View Job Seekers
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;

