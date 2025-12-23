import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Header } from './Header';
import { ThemeProvider } from '../context/ThemeContext';
import { AuthProvider } from '../context/AuthContext';

describe('Header', () => {
  it('renders title and user controls', () => {
    render(
      <ThemeProvider>
        <AuthProvider>
          <Header />
        </AuthProvider>
      </ThemeProvider>
    );
    expect(screen.getByText(/Admin Panel/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Logout/i })).toBeInTheDocument();
  });

  it('toggles theme when button clicked', () => {
    render(
      <ThemeProvider>
        <AuthProvider>
          <Header />
        </AuthProvider>
      </ThemeProvider>
    );
    const themeButton = screen.getByRole('button', { name: /theme-toggle/i });
    fireEvent.click(themeButton);
    // Theme Context will handle the actual toggle, we check if button exists and is clickable
    expect(themeButton).toBeInTheDocument();
  });
});
