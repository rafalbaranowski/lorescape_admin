import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Dashboard } from './Dashboard';
import { AuthProvider } from '../context/AuthContext';
import { ToastProvider } from '../context/ToastContext';
import { ThemeProvider } from '../context/ThemeContext';
import { apiFetch } from '../utils/api';

// Mock dependencies
vi.mock('../utils/api', () => ({
  apiFetch: vi.fn(),
}));

// Mock AuthContext to be authenticated
vi.mock('../context/AuthContext', async () => {
  const actual = await vi.importActual('../context/AuthContext');
  return {
    ...actual,
    useAuth: () => ({
      token: 'mock-token',
      isAuthenticated: true,
      login: vi.fn(),
      logout: vi.fn(),
    }),
  };
});

describe('Dashboard Selection Logic', () => {
  const mockMaps = [
    { id: '1', name: 'Map 1', tileCount: 10, sizeBytes: 100, createdAt: '', accessCount: 0 },
    { id: '2', name: 'Map 2', tileCount: 20, sizeBytes: 200, createdAt: '', accessCount: 0 },
    { id: '3', name: 'Map 3', tileCount: 30, sizeBytes: 300, createdAt: '', accessCount: 0 },
  ];

  beforeEach(() => {
    (apiFetch as any).mockResolvedValue({ data: mockMaps });
  });

  it('selects individual maps', async () => {
    render(
      <ThemeProvider>
        <ToastProvider>
          <Dashboard />
        </ToastProvider>
      </ThemeProvider>
    );

    await waitFor(() => expect(screen.getByText('Map 1')).toBeInTheDocument());

    const checkboxes = screen.getAllByRole('checkbox');
    // Assuming the first checkbox is "Select All" in the header, so indices 1, 2, 3 correspond to rows
    
    // Select Map 1
    fireEvent.click(checkboxes[1]); 
    expect(checkboxes[1]).toBeChecked();
    expect(checkboxes[2]).not.toBeChecked();

    // Select Map 2
    fireEvent.click(checkboxes[2]);
    expect(checkboxes[1]).toBeChecked();
    expect(checkboxes[2]).toBeChecked();

    // Deselect Map 1
    fireEvent.click(checkboxes[1]);
    expect(checkboxes[1]).not.toBeChecked();
    expect(checkboxes[2]).toBeChecked();
  });

  it('selects all maps', async () => {
    render(
      <ThemeProvider>
        <ToastProvider>
          <Dashboard />
        </ToastProvider>
      </ThemeProvider>
    );

    await waitFor(() => expect(screen.getByText('Map 1')).toBeInTheDocument());

    const selectAllCheckbox = screen.getAllByRole('checkbox')[0];
    
    // Select All
    fireEvent.click(selectAllCheckbox);
    const rowCheckboxes = screen.getAllByRole('checkbox').slice(1);
    rowCheckboxes.forEach(cb => expect(cb).toBeChecked());

    // Deselect All
    fireEvent.click(selectAllCheckbox);
    rowCheckboxes.forEach(cb => expect(cb).not.toBeChecked());
  });

  it('selects a range of maps using Shift+Click', async () => {
    render(
      <ThemeProvider>
        <ToastProvider>
          <Dashboard />
        </ToastProvider>
      </ThemeProvider>
    );

    await waitFor(() => expect(screen.getByText('Map 1')).toBeInTheDocument());

    const checkboxes = screen.getAllByRole('checkbox');
    // Map 1 is at index 1, Map 2 at index 2, Map 3 at index 3
    
    // Select Map 1 first (normally)
    fireEvent.click(checkboxes[1]);
    expect(checkboxes[1]).toBeChecked();

    // Shift+Click Map 3
    fireEvent.click(checkboxes[3], { shiftKey: true });

    // Verify all in range are checked
    expect(checkboxes[1]).toBeChecked();
    expect(checkboxes[2]).toBeChecked();
    expect(checkboxes[3]).toBeChecked();
  });
});
