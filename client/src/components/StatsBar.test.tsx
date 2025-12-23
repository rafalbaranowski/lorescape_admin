import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StatsBar } from './StatsBar';

describe('StatsBar', () => {
  it('renders stats correctly', () => {
    const stats = {
      totalMaps: 10,
      totalTiles: 5000,
      totalSizeBytes: 1048576, // 1 MB
    };

    render(<StatsBar stats={stats} />);
    
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('Total Maps')).toBeInTheDocument();
    
    expect(screen.getByText('5,000')).toBeInTheDocument();
    expect(screen.getByText('Total Tiles')).toBeInTheDocument();
    
    expect(screen.getByText('1 MB')).toBeInTheDocument();
    expect(screen.getByText('Storage Used')).toBeInTheDocument();
  });

  it('renders placeholders when stats are null', () => {
    render(<StatsBar stats={null} />);
    const values = screen.getAllByText('-');
    expect(values.length).toBe(3);
  });
});
