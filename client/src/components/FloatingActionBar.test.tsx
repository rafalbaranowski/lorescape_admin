import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FloatingActionBar } from './FloatingActionBar';

describe('FloatingActionBar', () => {
  it('renders correctly with selected count', () => {
    render(<FloatingActionBar selectedCount={5} onClear={() => {}} onDelete={() => {}} />);
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('items selected')).toBeInTheDocument();
    expect(screen.getByText('Delete Selected')).toBeInTheDocument();
    expect(screen.getByText('Clear Selection')).toBeInTheDocument();
  });

  it('calls handlers on button click', () => {
    const onClear = vi.fn();
    const onDelete = vi.fn();
    render(<FloatingActionBar selectedCount={3} onClear={onClear} onDelete={onDelete} />);

    fireEvent.click(screen.getByText('Clear Selection'));
    expect(onClear).toHaveBeenCalled();

    fireEvent.click(screen.getByText('Delete Selected'));
    expect(onDelete).toHaveBeenCalled();
  });

  it('does not render when selection count is 0', () => {
    const { container } = render(<FloatingActionBar selectedCount={0} onClear={() => {}} onDelete={() => {}} />);
    expect(container).toBeEmptyDOMElement();
  });
});
