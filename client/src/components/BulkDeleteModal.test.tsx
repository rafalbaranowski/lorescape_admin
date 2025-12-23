import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BulkDeleteModal } from './BulkDeleteModal';
import type { MapData } from '../types';

const mockMaps: MapData[] = [
  { id: '1', name: 'Forest', tileCount: 10, sizeBytes: 100, createdAt: '', accessCount: 0 },
  { id: '2', name: 'Dungeon', tileCount: 20, sizeBytes: 200, createdAt: '', accessCount: 0 },
];

describe('BulkDeleteModal', () => {
  it('renders list of maps to be deleted', () => {
    render(<BulkDeleteModal maps={mockMaps} isOpen={true} onClose={() => {}} onConfirm={async () => {}} />);
    expect(screen.getByText('Delete 2 Maps')).toBeInTheDocument();
    expect(screen.getByText('Forest')).toBeInTheDocument();
    expect(screen.getByText('Dungeon')).toBeInTheDocument();
  });

  it('calls handlers on button click', () => {
    const onConfirm = vi.fn().mockResolvedValue(undefined);
    const onClose = vi.fn();
    render(<BulkDeleteModal maps={mockMaps} isOpen={true} onClose={onClose} onConfirm={onConfirm} />);

    fireEvent.click(screen.getByText('Cancel'));
    expect(onClose).toHaveBeenCalled();

    fireEvent.click(screen.getByText('Confirm Delete'));
    expect(onConfirm).toHaveBeenCalled();
  });

  it('is hidden when isOpen is false', () => {
    const { container } = render(<BulkDeleteModal maps={mockMaps} isOpen={false} onClose={() => {}} onConfirm={async () => {}} />);
    expect(container).toBeEmptyDOMElement();
  });
});
