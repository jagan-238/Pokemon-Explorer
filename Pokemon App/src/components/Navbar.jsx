import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import './Navbar.css';

export default function Navbar({ darkMode, onToggleDark }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="navbar-logo">◈</span>
        <span className="navbar-title">PokéDex</span>
      </Link>
      <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        <Link to="/" className={location.pathname === '/' ? 'active' : ''} onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/search" className={location.pathname === '/search' ? 'active' : ''} onClick={() => setMenuOpen(false)}>Browse</Link>
        <Link to="/favorites" className={location.pathname === '/favorites' ? 'active' : ''} onClick={() => setMenuOpen(false)}>Favorites</Link>
        
      </div>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span /><span />
      </button>
    </nav>
  );
}
