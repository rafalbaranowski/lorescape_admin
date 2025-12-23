export interface MapData {
  id: string;
  name: string;
  tileCount: number;
  sizeBytes: number;
  createdAt: string;
  accessCount: number;
}

export interface AdminStats {
  totalMaps: number;
  totalTiles: number;
  totalSizeBytes: number;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}
