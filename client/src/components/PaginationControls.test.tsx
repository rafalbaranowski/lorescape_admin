import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PaginationControls } from './PaginationControls';

describe('PaginationControls', () => {
  it('renders correct page info', () => {
    render(
      <PaginationControls 
        currentPage={2} 
        totalPages={5} 
        onPageChange={() => {}} 
      />
    );
    expect(screen.getByText(/Page/i)).toBeInTheDocument();
    expect(screen.getByText(/2/i)).toBeInTheDocument();
    expect(screen.getByText(/of 5/i)).toBeInTheDocument();
  });

  it('disables previous button on first page', () => {
    render(
      <PaginationControls 
        currentPage={1} 
        totalPages={5} 
        onPageChange={() => {}} 
      />
    );
    const prevButton = screen.getByRole('button', { name: /previous/i });
    expect(prevButton).toBeDisabled();
  });

  it('disables next button on last page', () => {
    render(
      <PaginationControls 
        currentPage={5} 
        totalPages={5} 
        onPageChange={() => {}} 
      />
    );
    const nextButton = screen.getByRole('button', { name: /next/i });
    expect(nextButton).toBeDisabled();
  });

  it('calls onPageChange when buttons are clicked', () => {
    const onPageChange = vi.fn();
    render(
      <PaginationControls 
        currentPage={2} 
        totalPages={5} 
        onPageChange={onPageChange} 
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /previous/i }));
    expect(onPageChange).toHaveBeenCalledWith(1);

    fireEvent.click(screen.getByRole('button', { name: /next/i }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });
});
