import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { AuthScreen } from './AuthScreen';
import { AuthProvider } from '../context/AuthContext';
import { ToastProvider } from '../context/ToastContext';

describe('AuthScreen', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
    vi.stubGlobal('alert', vi.fn());
  });

  it('renders login form', () => {
    render(
      <ToastProvider>
        <AuthProvider>
          <AuthScreen />
        </AuthProvider>
      </ToastProvider>
    );
    expect(screen.getByPlaceholderText(/Admin Token/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Login/i })).toBeInTheDocument();
  });

  it('toggles token visibility', () => {
    render(
      <ToastProvider>
        <AuthProvider>
          <AuthScreen />
        </AuthProvider>
      </ToastProvider>
    );
    const input = screen.getByPlaceholderText(/Admin Token/i) as HTMLInputElement;
    const toggleButton = screen.getByTitle(/Show\/Hide password/i);

    expect(input.type).toBe('password');
    
    fireEvent.click(toggleButton);
    expect(input.type).toBe('text');

    fireEvent.click(toggleButton);
    expect(input.type).toBe('password');
  });

  it('successful login calls fetch and sets token', async () => {
    (fetch as any).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: [] }),
    });

    render(
      <ToastProvider>
        <AuthProvider>
          <AuthScreen />
        </AuthProvider>
      </ToastProvider>
    );

    const input = screen.getByPlaceholderText(/Admin Token/i);
    fireEvent.change(input, { target: { value: 'valid-token' } });
    
    const loginButton = screen.getByRole('button', { name: /Login/i });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/maps'), expect.objectContaining({
        headers: { 'X-Admin-Token': 'valid-token' }
      }));
    });
  });

  it('failed login shows toast', async () => {
    (fetch as any).mockResolvedValue({
      ok: false,
    });

    render(
      <ToastProvider>
        <AuthProvider>
          <AuthScreen />
        </AuthProvider>
      </ToastProvider>
    );

    const input = screen.getByPlaceholderText(/Admin Token/i);
    fireEvent.change(input, { target: { value: 'invalid-token' } });
    
    const loginButton = screen.getByRole('button', { name: /Login/i });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.getByText(/Authentication failed/i)).toBeInTheDocument();
    });
  });
});
