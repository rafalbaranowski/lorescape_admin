import React from 'react';
import { formatBytes } from '../utils/formatters';
import type { AdminStats } from '../types';
import './StatsBar.css';

interface StatsBarProps {
  stats: AdminStats | null;
}

export function StatsBar({ stats }: StatsBarProps) {
  return (
    <div className="stats-bar">
      <div className="stat">
        <div className="stat-value">{stats ? stats.totalMaps.toLocaleString() : '-'}</div>
        <div className="stat-label">Total Maps</div>
      </div>
      <div className="stat">
        <div className="stat-value">{stats ? stats.totalTiles.toLocaleString() : '-'}</div>
        <div className="stat-label">Total Tiles</div>
      </div>
      <div className="stat">
        <div className="stat-value">{stats ? formatBytes(stats.totalSizeBytes) : '-'}</div>
        <div className="stat-label">Storage Used</div>
      </div>
    </div>
  );
}
