import React from 'react';
import './FloatingActionBar.css';

interface FloatingActionBarProps {
  selectedCount: number;
  onClear: () => void;
  onDelete: () => void;
}

export function FloatingActionBar({ selectedCount, onClear, onDelete }: FloatingActionBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="floating-action-bar">
      <div className="selection-count">
        <strong>{selectedCount}</strong> items selected
      </div>
      <div className="action-buttons">
        <button className="btn btn-secondary" onClick={onClear}>
          Clear Selection
        </button>
        <button className="btn btn-danger" onClick={onDelete}>
          <i className="fas fa-trash"></i> Delete Selected
        </button>
      </div>
    </div>
  );
}
