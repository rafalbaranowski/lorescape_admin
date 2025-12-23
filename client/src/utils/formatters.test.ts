import { describe, it, expect } from 'vitest';
import { formatBytes, formatDate } from './formatters';

describe('formatters', () => {
  describe('formatBytes', () => {
    it('formats 0 bytes correctly', () => {
      expect(formatBytes(0)).toBe('0 B');
    });

    it('formats KB correctly', () => {
      expect(formatBytes(1024)).toBe('1 KB');
    });

    it('formats MB correctly', () => {
      expect(formatBytes(1048576)).toBe('1 MB');
    });

    it('handles non-integer values correctly', () => {
      expect(formatBytes(1500)).toBe('1.46 KB');
    });
  });

  describe('formatDate', () => {
    it('returns "-" for empty input', () => {
      expect(formatDate('')).toBe('-');
    });

    it('formats a date string correctly', () => {
      const date = '2023-01-01T12:00:00Z';
      // Use toContain to avoid locale-specific issues in different environments
      expect(formatDate(date)).toContain('2023');
      expect(formatDate(date)).toContain('Jan');
    });
  });
});
