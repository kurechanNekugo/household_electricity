import { describe, expect, test } from '@jest/globals';
import { parseUsageCsv } from '../src/features/import/csvParser';

describe('chart-related helpers smoke', () => {
  test('parser helper still emits slot rows for chart consumers', () => {
    const parsed = parseUsageCsv(
      'usage.csv',
      ['header', 'period,20260201,20260228', 'ignored', `20260214,${Array.from({ length: 48 }, () => '1').join(',')}`].join('\n'),
      []
    );

    expect(parsed.slots).toHaveLength(48);
  });
});
