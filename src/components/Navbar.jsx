import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <div className="page-wrapper navbar-inner">
        <Link to="/" className="navbar-brand">
          User<span>Vault</span>
        </Link>

        <div className="navbar-actions">
          {pathname !== '/add' && (
            <Link to="/add" className="btn btn-primary">
              + New User
            </Link>
          )}

          <button
            className="btn btn-ghost btn-icon"
            onClick={toggle}
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </nav>
  );
}
