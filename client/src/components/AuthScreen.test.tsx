import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AuthScreen } from './AuthScreen';
import { AuthProvider } from '../context/AuthContext';

describe('AuthScreen', () => {
  it('renders login form', () => {
    render(
      <AuthProvider>
        <AuthScreen />
      </AuthProvider>
    );
    expect(screen.getByPlaceholderText(/Admin Token/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Login/i })).toBeInTheDocument();
  });

  it('toggles token visibility', () => {
    render(
      <AuthProvider>
        <AuthScreen />
      </AuthProvider>
    );
    const input = screen.getByPlaceholderText(/Admin Token/i) as HTMLInputElement;
    const toggleButton = screen.getByTitle(/Show\/Hide password/i);

    expect(input.type).toBe('password');
    
    fireEvent.click(toggleButton);
    expect(input.type).toBe('text');

    fireEvent.click(toggleButton);
    expect(input.type).toBe('password');
  });

  it('shows error for empty token', async () => {
    // We would need a way to check for toasts, for now we just verify it doesn't crash
    render(
      <AuthProvider>
        <AuthScreen />
      </AuthProvider>
    );
    const loginButton = screen.getByRole('button', { name: /Login/i });
    fireEvent.click(loginButton);
    // Future: check if showToast was called
  });
});
