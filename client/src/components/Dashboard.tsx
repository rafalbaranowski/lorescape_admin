import { useEffect, useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Header } from './Header';
import { StatsBar } from './StatsBar';
import { MapTable } from './MapTable';
import { SearchBox } from './SearchBox';
import { RenameModal } from './RenameModal';
import { BulkDeleteModal } from './BulkDeleteModal';
import { FloatingActionBar } from './FloatingActionBar';
import { PaginationControls } from './PaginationControls';
import { PageLimitSelector } from './PageLimitSelector';
import type { AdminStats, MapData, ApiResponse } from '../types';
import { apiFetch } from '../utils/api';

export function Dashboard() {
  const { token } = useAuth();
  const { showToast } = useToast();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [maps, setMaps] = useState<MapData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [renamingMap, setRenamingMap] = useState<MapData | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [lastSelectedId, setLastSelectedId] = useState<string | null>(null);
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [totalCount, setTotalCount] = useState(0);

  const totalPages = Math.max(1, Math.ceil(totalCount / itemsPerPage));

  const loadData = async () => {
    if (!token) return;
    setLoading(true);
    setSelectedIds(new Set()); // Clear selection on refresh
    setLastSelectedId(null);
    setIsBulkDeleteModalOpen(false);
    try {
      const mapsData = await apiFetch<ApiResponse<MapData[]>>('/maps', token, {
        params: { page: currentPage, limit: itemsPerPage }
      });
      const fetchedMaps = mapsData.data || [];
      setMaps(fetchedMaps);

      // Backend response uses 'pagination' key
      const pagination = (mapsData as any).pagination;
      if (pagination) {
        setTotalCount(pagination.total);
      } else {
        // Fallback for backward compatibility
        setTotalCount(fetchedMaps.length);
      }

      const calculatedStats: AdminStats = {
        totalMaps: pagination ? pagination.total : fetchedMaps.length,
        totalTiles: fetchedMaps.reduce((sum, m) => sum + (m.tileCount || 0), 0),
        totalSizeBytes: fetchedMaps.reduce((sum, m) => sum + (m.sizeBytes || 0), 0),
      };

      setStats(calculatedStats);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      showToast('Failed to load maps', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [token, currentPage, itemsPerPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLimitChange = (limit: number) => {
    setItemsPerPage(limit);
    setCurrentPage(1);
  };

  const handleSelect = (id: string, shiftKey: boolean) => {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      
      if (shiftKey && lastSelectedId && lastSelectedId !== id) {
        // Range selection
        const mapIds = filteredMaps.map(m => m.id);
        const start = mapIds.indexOf(lastSelectedId);
        const end = mapIds.indexOf(id);
        
        if (start !== -1 && end !== -1) {
          const [min, max] = start < end ? [start, end] : [end, start];
          const rangeIds = mapIds.slice(min, max + 1);
          
          // If the item we clicked is currently selected, we are likely trying to deselect a range
          // but shift-selection is usually additive. Standard behavior is to select the range.
          rangeIds.forEach(rangeId => newSet.add(rangeId));
        }
      } else {
        // Individual toggle
        if (newSet.has(id)) {
          newSet.delete(id);
        } else {
          newSet.add(id);
        }
      }
      return newSet;
    });
    setLastSelectedId(id);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      // Select all currently visible (filtered) maps
      const allIds = filteredMaps.map(m => m.id);
      setSelectedIds(new Set(allIds));
    } else {
      setSelectedIds(new Set());
    }
    setLastSelectedId(null);
  };

  const handleRename = async (id: string, newName: string) => {
    if (!token) return;
    try {
      await apiFetch(`/maps/${id}`, token, {
        method: 'PUT',
        body: JSON.stringify({ name: newName }),
      });
      showToast('Map renamed successfully', 'success');
      loadData();
    } catch (error) {
      showToast('Failed to rename map', 'error');
      throw error;
    }
  };

  const handleBulkDelete = async () => {
    if (!token || selectedIds.size === 0) return;
    
    const idsToDelete = Array.from(selectedIds);
    let successCount = 0;
    let failCount = 0;

    for (const id of idsToDelete) {
      try {
        await apiFetch(`/maps/${id}`, token, {
          method: 'DELETE',
        });
        successCount++;
      } catch (error) {
        console.error(`Failed to delete map ${id}:`, error);
        failCount++;
      }
    }

    if (successCount > 0) {
      showToast(`Successfully deleted ${successCount} maps`, 'success');
    }
    if (failCount > 0) {
      showToast(`Failed to delete ${failCount} maps`, 'error');
    }

    setSelectedIds(new Set());
    loadData();
  };

  const handleDelete = async (map: MapData) => {
    if (!token) return;
    if (!window.confirm(`Are you sure you want to delete "${map.name || 'this map'}"?\n\nThis action cannot be undone.`)) {
      return;
    }

    try {
      await apiFetch(`/maps/${map.id}`, token, {
        method: 'DELETE',
      });
      showToast('Map deleted successfully', 'success');
      loadData();
    } catch (error) {
      showToast('Failed to delete map', 'error');
    }
  };

  const handleDownload = async (map: MapData) => {
    if (!token) return;
    try {
      const response = await fetch(`https://lorescape-backend-api-rkbar-b3ee0646cdb7.herokuapp.com/api/admin/maps/${map.id}/download?adminToken=${encodeURIComponent(token)}`);
      if (!response.ok) throw new Error('Download failed');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `map_${map.id}.lsm`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      showToast('Download started', 'success');
    } catch (error) {
      showToast('Failed to download map', 'error');
    }
  };

  const handleShare = (map: MapData) => {
    const shareUrl = `${window.location.origin}/?share=${map.id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      showToast('Share link copied to clipboard', 'success');
    }).catch(() => {
      prompt('Share link:', shareUrl);
    });
  };

  const filteredMaps = useMemo(() => {
    if (!searchQuery) return maps;
    const lowerQuery = searchQuery.toLowerCase();
    return maps.filter(
      (map) =>
        (map.name || '').toLowerCase().includes(lowerQuery) ||
        (map.id || '').toLowerCase().includes(lowerQuery)
    );
  }, [maps, searchQuery]);

  const selectedMapsList = useMemo(() => {
    return maps.filter(m => selectedIds.has(m.id));
  }, [maps, selectedIds]);

  return (
    <div className="dashboard-container">
      <Header />
      <div className="container" style={{ maxWidth: '1400px', margin: '0 auto', padding: '20px', paddingBottom: '80px' }}>
        <StatsBar stats={stats} />
        
        <div className="controls" style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
          <SearchBox value={searchQuery} onChange={setSearchQuery} placeholder="Search maps..." />
          <PageLimitSelector value={itemsPerPage} onChange={handleLimitChange} />
          <button className="btn btn-primary" onClick={loadData}>
            <i className="fas fa-sync"></i> Refresh
          </button>
        </div>

        {!loading && totalPages > 1 && (
          <PaginationControls 
            currentPage={currentPage} 
            totalPages={totalPages} 
            onPageChange={handlePageChange} 
          />
        )}

        {loading ? (
          <div className="loading" style={{ display: 'flex', justifyContent: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
            <i className="fas fa-spinner fa-spin fa-2x"></i>
          </div>
        ) : (
          <>
            <MapTable 
              maps={filteredMaps} 
              selectedIds={selectedIds}
              onSelect={handleSelect}
              onSelectAll={handleSelectAll}
              onRename={(map) => setRenamingMap(map)}
              onDelete={handleDelete}
              onDownload={handleDownload}
              onShare={handleShare}
            />
            {totalPages > 1 && (
              <PaginationControls 
                currentPage={currentPage} 
                totalPages={totalPages} 
                onPageChange={handlePageChange} 
              />
            )}
          </>
        )}

        <RenameModal 
          map={renamingMap}
          isOpen={!!renamingMap}
          onClose={() => setRenamingMap(null)}
          onSave={handleRename}
        />

        <BulkDeleteModal 
          maps={selectedMapsList}
          isOpen={isBulkDeleteModalOpen}
          onClose={() => setIsBulkDeleteModalOpen(false)}
          onConfirm={handleBulkDelete}
        />

        <FloatingActionBar 
          selectedCount={selectedIds.size}
          onClear={() => setSelectedIds(new Set())}
          onDelete={() => setIsBulkDeleteModalOpen(true)}
        />
      </div>
    </div>
  );
}
