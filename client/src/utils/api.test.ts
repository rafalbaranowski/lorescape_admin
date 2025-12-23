import { describe, it, expect, vi, beforeEach } from 'vitest';
import { apiFetch } from './api';

describe('apiFetch', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  it('appends query parameters to the URL', async () => {
    (fetch as any).mockResolvedValue({
      ok: true,
      text: () => Promise.resolve('{}'),
    });

    await apiFetch('/maps', 'token', {
      params: { page: 1, limit: 20 },
    } as any);

    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('/maps?page=1&limit=20'),
      expect.any(Object)
    );
  });
});
