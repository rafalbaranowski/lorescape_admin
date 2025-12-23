import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MapTable } from './MapTable';
import type { MapData } from '../types';

const mockMaps: MapData[] = [
  {
    id: 'map-1',
    name: 'Forest Encounter',
    tileCount: 150,
    sizeBytes: 10240,
    createdAt: '2023-01-01T10:00:00Z',
    accessCount: 5,
  },
  {
    id: 'map-2',
    name: 'Dungeon Level 1',
    tileCount: 300,
    sizeBytes: 20480,
    createdAt: '2023-01-02T14:00:00Z',
    accessCount: 12,
  },
];

describe('MapTable', () => {
  it('renders list of maps', () => {
    render(<MapTable maps={mockMaps} />);
    expect(screen.getByText('Forest Encounter')).toBeInTheDocument();
    expect(screen.getByText('Dungeon Level 1')).toBeInTheDocument();
    expect(screen.getByText('map-1')).toBeInTheDocument();
    expect(screen.getByText('150 tiles')).toBeInTheDocument();
  });

  it('renders empty state when no maps provided', () => {
    render(<MapTable maps={[]} />);
    expect(screen.getByText(/No maps found/i)).toBeInTheDocument();
  });

  it('calls action handlers', () => {
    // We will pass handlers as props in the implementation
    const onRename = vi.fn();
    const onDelete = vi.fn();
    const onDownload = vi.fn();
    const onShare = vi.fn();

    render(
      <MapTable 
        maps={mockMaps} 
        onRename={onRename} 
        onDelete={onDelete}
        onDownload={onDownload}
        onShare={onShare}
      />
    );

    const renameButtons = screen.getAllByTitle('Rename');
    fireEvent.click(renameButtons[0]);
    expect(onRename).toHaveBeenCalledWith(mockMaps[0]);

    const deleteButtons = screen.getAllByTitle('Delete');
    fireEvent.click(deleteButtons[0]);
    expect(onDelete).toHaveBeenCalledWith(mockMaps[0]);
  });
});
