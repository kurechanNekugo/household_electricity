import { describe, expect, test } from '@jest/globals';
import { parseUsageCsv, toIsoDate } from '../src/features/import/csvParser';
import { ImportError } from '../src/types';

describe('csvParser', () => {
  test('formats yyyymmdd', () => {
    expect(toIsoDate('20260214')).toBe('2026-02-14');
  });

  test('rejects malformed date', () => {
    expect(() => toIsoDate('2026-02-14')).toThrow();
  });

  test('parses usage csv rows into 48 slots', () => {
    const errors: ImportError[] = [];
    const text = [
      'header',
      'period,20260201,20260228',
      'ignored',
      `20260214,${Array.from({ length: 48 }, (_, index) => index + 1).join(',')}`
    ].join('\n');

    const parsed = parseUsageCsv('usage.csv', text, errors);

    expect(parsed.periodFrom).toBe('2026-02-01');
    expect(parsed.periodTo).toBe('2026-02-28');
    expect(parsed.slots).toHaveLength(48);
    expect(parsed.slots[0]).toEqual({ date: '2026-02-14', slotIndex: 0, kwh: 1 });
    expect(parsed.slots[47]).toEqual({ date: '2026-02-14', slotIndex: 47, kwh: 48 });
    expect(errors).toEqual([]);
  });
});
