import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './PublicNavbar.css';

const PublicNavbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="public-navbar">
      <div className="public-navbar-container">
        <Link to="/" className="public-navbar-brand">
          <div className="public-navbar-logo">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Hexagon */}
              <path d="M16 4L24 8V16L16 20L8 16V8L16 4Z" fill="#16a34a"/>
              {/* Arrow pointing right */}
              <path d="M14 12L18 16L14 20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              <path d="M18 16L22 16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="public-navbar-brand-text">
            <span className="public-navbar-brand-name">PydahSoft</span>
            <span className="public-navbar-brand-tagline">innovations that matters</span>
          </div>
        </Link>

        <button 
          className={`public-navbar-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`public-navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`public-navbar-link ${isActive('/') && location.pathname !== '/vacancies' ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/about" 
            className={`public-navbar-link ${isActive('/about') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
          <Link 
            to="/services" 
            className={`public-navbar-link ${isActive('/services') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Services
          </Link>
          <Link 
            to="/solutions" 
            className={`public-navbar-link ${isActive('/solutions') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Solutions
          </Link>
          <Link 
            to="/blog" 
            className={`public-navbar-link ${isActive('/blog') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Blog
          </Link>
          <Link 
            to="/vacancies" 
            className={`public-navbar-link ${isActive('/vacancies') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Vacancies
          </Link>
          <Link 
            to="/contact" 
            className={`public-navbar-link ${isActive('/contact') ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default PublicNavbar;

