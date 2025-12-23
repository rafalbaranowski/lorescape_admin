import React, { useEffect, useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { Header } from './Header';
import { StatsBar } from './StatsBar';
import { MapTable } from './MapTable';
import { SearchBox } from './SearchBox';
import type { AdminStats, MapData, ApiResponse } from '../types';
import { apiFetch } from '../utils/api';

export function Dashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [maps, setMaps] = useState<MapData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const loadData = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const mapsData = await apiFetch<ApiResponse<MapData[]>>('/maps', token);
      const fetchedMaps = mapsData.data || [];
      setMaps(fetchedMaps);

      const calculatedStats: AdminStats = {
        totalMaps: fetchedMaps.length,
        totalTiles: fetchedMaps.reduce((sum, m) => sum + (m.tileCount || 0), 0),
        totalSizeBytes: fetchedMaps.reduce((sum, m) => sum + (m.sizeBytes || 0), 0),
      };

      setStats(calculatedStats);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [token]);

  const filteredMaps = useMemo(() => {
    if (!searchQuery) return maps;
    const lowerQuery = searchQuery.toLowerCase();
    return maps.filter(
      (map) =>
        (map.name || '').toLowerCase().includes(lowerQuery) ||
        (map.id || '').toLowerCase().includes(lowerQuery)
    );
  }, [maps, searchQuery]);

  return (
    <div className="dashboard-container">
      <Header />
      <div className="container" style={{ maxWidth: '1400px', margin: '0 auto', padding: '20px' }}>
        <StatsBar stats={stats} />
        
        <div className="controls" style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <SearchBox value={searchQuery} onChange={setSearchQuery} placeholder="Search maps..." />
          <button className="btn btn-primary" onClick={loadData}>
            <i className="fas fa-sync"></i> Refresh
          </button>
        </div>

        {loading ? (
          <div className="loading" style={{ display: 'flex', justifyContent: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
            <i className="fas fa-spinner fa-spin fa-2x"></i>
          </div>
        ) : (
          <MapTable 
            maps={filteredMaps} 
            // Handlers will be implemented in the next phase
            onRename={() => {}}
            onDelete={() => {}}
            onDownload={() => {}}
            onShare={() => {}}
          />
        )}
      </div>
    </div>
  );
}
