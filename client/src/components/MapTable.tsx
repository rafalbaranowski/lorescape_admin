import React from 'react';
import type { MapData } from '../types';
import { formatBytes, formatDate } from '../utils/formatters';
import './MapTable.css';

interface MapTableProps {
  maps: MapData[];
  onRename?: (map: MapData) => void;
  onDelete?: (map: MapData) => void;
  onDownload?: (map: MapData) => void;
  onShare?: (map: MapData) => void;
}

export function MapTable({ maps, onRename, onDelete, onDownload, onShare }: MapTableProps) {
  if (maps.length === 0) {
    return (
      <div className="table-container">
        <table>
          <thead>
            <tr>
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
              <td colSpan={7}>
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
            <tr key={map.id}>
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
