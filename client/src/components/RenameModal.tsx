import React, { useState, useEffect } from 'react';
import type { MapData } from '../types';
import './RenameModal.css';

interface RenameModalProps {
  map: MapData | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, newName: string) => Promise<void>;
}

export function RenameModal({ map, isOpen, onClose, onSave }: RenameModalProps) {
  const [newName, setNewName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (map) {
      setNewName(map.name || '');
    }
  }, [map]);

  if (!isOpen || !map) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    setIsSubmitting(true);
    try {
      await onSave(map.id, newName.trim());
      onClose();
    } catch (error) {
      console.error('Failed to rename map:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Rename Map</h3>
          <button className="modal-close" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="new-map-name">New Map Name</label>
            <input
              type="text"
              id="new-map-name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Enter new name..."
              autoFocus
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting || !newName.trim()}>
              <i className={`fas ${isSubmitting ? 'fa-spinner fa-spin' : 'fa-save'}`}></i>
              {isSubmitting ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
