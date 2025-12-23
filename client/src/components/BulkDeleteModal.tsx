import React, { useState } from 'react';
import type { MapData } from '../types';
import './BulkDeleteModal.css';

interface BulkDeleteModalProps {
  maps: MapData[];
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

export function BulkDeleteModal({ maps, isOpen, onClose, onConfirm }: BulkDeleteModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  if (!isOpen || maps.length === 0) return null;

  const handleConfirm = async () => {
    setIsDeleting(true);
    try {
      await onConfirm();
      onClose();
    } catch (error) {
      console.error('Bulk deletion failed:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Delete {maps.length} Maps</h3>
          <button className="modal-close" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="modal-content">
          <p style={{ marginBottom: '16px', color: 'var(--text-secondary)' }}>
            Are you sure you want to delete the following maps? This action cannot be undone.
          </p>
          <ul className="delete-list">
            {maps.map((map) => (
              <li key={map.id} className="delete-item">
                <span className="map-name">{map.name || 'Unnamed Map'}</span>
                <code className="map-id">{map.id}</code>
              </li>
            ))}
          </ul>
        </div>
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isDeleting}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={handleConfirm} disabled={isDeleting}>
            <i className={`fas ${isDeleting ? 'fa-spinner fa-spin' : 'fa-trash'}`}></i>
            {isDeleting ? 'Deleting...' : 'Confirm Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
