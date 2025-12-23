import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import './Header.css';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();

  return (
    <header className="admin-header">
      <div className="header-content">
        <h1>
          <i className="fas fa-shield-halved"></i>
          Admin Panel
        </h1>
        <div className="header-actions">
          <button 
            className="btn btn-secondary theme-toggle" 
            onClick={toggleTheme}
            aria-label="theme-toggle"
            title="Toggle Theme"
          >
            <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
          </button>
          <a href="index.html" className="btn btn-secondary">
            <i className="fas fa-map"></i> Back to Builder
          </a>
          <button className="btn btn-danger" onClick={logout}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </div>
    </header>
  );
}
