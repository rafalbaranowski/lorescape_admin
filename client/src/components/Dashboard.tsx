import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Header } from './Header';
import { StatsBar } from './StatsBar';
import { AdminStats, MapData, ApiResponse } from '../types';
import { apiFetch } from '../utils/api';

export function Dashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      if (!token) return;
      try {
        const mapsData = await apiFetch<ApiResponse<MapData[]>>('/maps', token);
        const maps = mapsData.data;

        const calculatedStats: AdminStats = {
          totalMaps: maps.length,
          totalTiles: maps.reduce((sum, m) => sum + (m.tileCount || 0), 0),
          totalSizeBytes: maps.reduce((sum, m) => sum + (m.sizeBytes || 0), 0),
        };

        setStats(calculatedStats);
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [token]);

  return (
    <div className="dashboard-container">
      <Header />
      <div className="container" style={{ maxWidth: '1400px', margin: '0 auto', padding: '20px' }}>
        <StatsBar stats={stats} />
        {loading && <div className="loading"><i className="fas fa-spinner fa-spin"></i> Loading...</div>}
        {/* Placeholder for MapTable */}
        {!loading && <div className="placeholder">Map list will go here...</div>}
      </div>
    </div>
  );
}
