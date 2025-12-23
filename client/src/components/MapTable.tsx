import React from 'react';
import type { MapData } from '../types';
import { formatBytes, formatDate } from '../utils/formatters';
import './MapTable.css';

interface MapTableProps {
  maps: MapData[];
  selectedIds?: Set<string>;
  onSelect?: (id: string, shiftKey: boolean) => void;
  onSelectAll?: (checked: boolean) => void;
  onRename?: (map: MapData) => void;
  onDelete?: (map: MapData) => void;
  onDownload?: (map: MapData) => void;
  onShare?: (map: MapData) => void;
}

export function MapTable({ maps, selectedIds, onSelect, onSelectAll, onRename, onDelete, onDownload, onShare }: MapTableProps) {
  const allSelected = maps.length > 0 && maps.every(map => selectedIds?.has(map.id));
  const someSelected = maps.length > 0 && maps.some(map => selectedIds?.has(map.id));

  if (maps.length === 0) {
    return (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th style={{ width: '40px' }}>
                <input type="checkbox" disabled />
              </th>
              <th>Map Name</th>
              <th>ID</th>
              <th>Tiles</th>
              <th>Size</th>
              <th>Created</th>
              <th>Views</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={8}>
                <div className="empty-state">
                  <i className="fas fa-inbox"></i>
                  <p>No maps found</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th style={{ width: '40px' }}>
              <input 
                type="checkbox" 
                checked={allSelected}
                ref={input => { if (input) input.indeterminate = someSelected && !allSelected }}
                onChange={(e) => onSelectAll?.(e.target.checked)}
              />
            </th>
            <th>Map Name</th>
            <th>ID</th>
            <th>Tiles</th>
            <th>Size</th>
            <th>Created</th>
            <th>Views</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {maps.map((map) => (
            <tr key={map.id} className={selectedIds?.has(map.id) ? 'selected' : ''}>
              <td>
                <input 
                  type="checkbox" 
                  checked={selectedIds?.has(map.id) || false}
                  onChange={(e) => {
                    // React events are synthetic, we need the native event for shiftKey check in the handler
                    // But onChange doesn't give mouse event info easily. 
                    // Better to use onClick on the input or just pass the logic up if possible.
                    // Actually, onClick is better for modifier keys.
                  }}
                  onClick={(e) => onSelect?.(map.id, e.nativeEvent.shiftKey)}
                />
              </td>
              <td>
                <div className="map-name">{map.name || 'Unnamed Map'}</div>
              </td>
              <td>
                <code className="map-id">{map.id}</code>
              </td>
              <td>
                <span className="badge">{map.tileCount || 0} tiles</span>
              </td>
              <td>
                <strong>{formatBytes(map.sizeBytes || 0)}</strong>
              </td>
              <td>{formatDate(map.createdAt)}</td>
              <td>{map.accessCount || 0}</td>
              <td>
                <div className="actions">
                  <button 
                    className="btn-icon" 
                    onClick={() => onRename?.(map)} 
                    title="Rename"
                  >
                    <i className="fas fa-edit"></i>
                  </button>
                  <button 
                    className="btn-icon" 
                    onClick={() => onDownload?.(map)} 
                    title="Download"
                  >
                    <i className="fas fa-download"></i>
                  </button>
                  <button 
                    className="btn-icon" 
                    onClick={() => onShare?.(map)} 
                    title="Share Link"
                  >
                    <i className="fas fa-link"></i>
                  </button>
                  <button 
                    className="btn-icon danger" 
                    onClick={() => onDelete?.(map)} 
                    title="Delete"
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
