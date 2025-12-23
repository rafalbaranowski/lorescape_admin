import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PageLimitSelector } from './PageLimitSelector';

describe('PageLimitSelector', () => {
  it('renders with initial value and correct options', () => {
    render(<PageLimitSelector value={20} onChange={() => {}} />);
    const select = screen.getByRole('combobox') as HTMLSelectElement;
    expect(select.value).toBe('20');
    expect(screen.getByText('20 per page')).toBeInTheDocument();
    expect(screen.getByText('50 per page')).toBeInTheDocument();
    expect(screen.getByText('100 per page')).toBeInTheDocument();
  });

  it('calls onChange when a new option is selected', () => {
    const onChange = vi.fn();
    render(<PageLimitSelector value={20} onChange={onChange} />);
    const select = screen.getByRole('combobox');
    
    fireEvent.change(select, { target: { value: '50' } });
    expect(onChange).toHaveBeenCalledWith(50);
  });
});
