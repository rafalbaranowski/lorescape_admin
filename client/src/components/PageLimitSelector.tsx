import React from 'react';
import './PageLimitSelector.css';

interface PageLimitSelectorProps {
  value: number;
  onChange: (limit: number) => void;
}

export function PageLimitSelector({ value, onChange }: PageLimitSelectorProps) {
  return (
    <div className="page-limit-selector">
      <select 
        value={value} 
        onChange={(e) => onChange(Number(e.target.value))}
        className="btn btn-secondary"
      >
        <option value={20}>20 per page</option>
        <option value={50}>50 per page</option>
        <option value={100}>100 per page</option>
      </select>
    </div>
  );
}
