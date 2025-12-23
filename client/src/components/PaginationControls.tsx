import React from 'react';
import './PaginationControls.css';

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function PaginationControls({ currentPage, totalPages, onPageChange }: PaginationControlsProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination-controls">
      <button 
        className="btn btn-secondary" 
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="previous"
      >
        <i className="fas fa-chevron-left"></i> Previous
      </button>
      
      <span className="page-info">
        Page <strong>{currentPage}</strong> of {totalPages}
      </span>

      <button 
        className="btn btn-secondary" 
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="next"
      >
        Next <i className="fas fa-chevron-right"></i>
      </button>
    </div>
  );
}
