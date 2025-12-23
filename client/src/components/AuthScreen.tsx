import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import './AuthScreen.css';

export function AuthScreen() {
  const [tokenInput, setTokenInput] = useState('');
  const [showToken, setShowToken] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tokenInput.trim()) {
      showToast('Please enter admin token', 'warning');
      return;
    }
    
    try {
      await login(tokenInput.trim());
      showToast('Login successful', 'success');
    } catch (error) {
      showToast('Authentication failed: Invalid token', 'error');
    }
  };

  return (
    <div className="token-input-container">
      <div className="token-input-box">
        <h2><i className="fas fa-lock"></i> Admin Authentication</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Enter admin token to access the panel
        </p>
        <form onSubmit={handleLogin}>
          <div className="password-input-wrapper">
            <input
              type={showToken ? 'text' : 'password'}
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder="Admin Token"
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowToken(!showToken)}
              title="Show/Hide password"
            >
              <i className={`fas ${showToken ? 'fa-eye-slash' : 'fa-eye'}`}></i>
            </button>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            <i className="fas fa-sign-in-alt"></i> Login
          </button>
        </form>
      </div>
    </div>
  );
}
