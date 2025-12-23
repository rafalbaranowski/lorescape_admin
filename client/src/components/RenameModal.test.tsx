import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { RenameModal } from './RenameModal';
import type { MapData } from '../types';

const mockMap: MapData = {
  id: 'map-1',
  name: 'Forest Encounter',
  tileCount: 150,
  sizeBytes: 10240,
  createdAt: '2023-01-01T10:00:00Z',
  accessCount: 5,
};

describe('RenameModal', () => {
  it('renders with current map name', () => {
    render(<RenameModal map={mockMap} isOpen={true} onClose={() => {}} onSave={async () => {}} />);
    expect(screen.getByText('Rename Map')).toBeInTheDocument();
    const input = screen.getByPlaceholderText(/Enter new name/i) as HTMLInputElement;
    expect(input.value).toBe('Forest Encounter');
  });

  it('calls onSave with new name', () => {
    const onSave = vi.fn().mockResolvedValue(undefined);
    render(<RenameModal map={mockMap} isOpen={true} onClose={() => {}} onSave={onSave} />);
    
    const input = screen.getByPlaceholderText(/Enter new name/i);
    fireEvent.change(input, { target: { value: 'New Forest Name' } });
    
    const saveButton = screen.getByText('Save');
    fireEvent.click(saveButton);
    
    expect(onSave).toHaveBeenCalledWith(mockMap.id, 'New Forest Name');
  });

  it('calls onClose when cancel clicked', () => {
    const onClose = vi.fn();
    render(<RenameModal map={mockMap} isOpen={true} onClose={onClose} onSave={async () => {}} />);
    
    const cancelButton = screen.getByText('Cancel');
    fireEvent.click(cancelButton);
    
    expect(onClose).toHaveBeenCalled();
  });
});
