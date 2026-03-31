import { describe, expect, jest, test } from '@jest/globals';
import * as db from '../src/db';
import { getAverageHourlyProfile, getAverageSlotProfile, getMonthCoverage } from '../src/services';

jest.mock('../src/db', () => ({
  execute: jest.fn(),
  queryAll: jest.fn(),
  queryOne: jest.fn()
}));

const mockedQueryAll = jest.mocked(db.queryAll);
const mockedQueryOne = jest.mocked(db.queryOne);

describe('time profile services', () => {
  test('getAverageSlotProfile returns 48 slots and fills missing values with zero', async () => {
    mockedQueryAll.mockResolvedValueOnce([
      { slot_index: 0, avg_kwh: 1.5 },
      { slot_index: 1, avg_kwh: 2.5 },
      { slot_index: 47, avg_kwh: 3.5 }
    ]);

    const values = await getAverageSlotProfile('2026-03');

    expect(values).toHaveLength(48);
    expect(values[0]).toBe(1.5);
    expect(values[1]).toBe(2.5);
    expect(values[2]).toBe(0);
    expect(values[47]).toBe(3.5);
  });

  test('getAverageHourlyProfile averages each pair of 30-minute slots', async () => {
    mockedQueryAll.mockResolvedValueOnce(
      Array.from({ length: 48 }, (_, slot_index) => ({
        slot_index,
        avg_kwh: slot_index
      }))
    );

    const values = await getAverageHourlyProfile('2026-03');

    expect(values).toHaveLength(24);
    expect(values[0]).toBe(0.5);
    expect(values[1]).toBe(2.5);
    expect(values[23]).toBe(46.5);
  });

  test('getMonthCoverage returns the actual imported date range and day count', async () => {
    mockedQueryOne.mockResolvedValueOnce({
      period_from: '2026-03-05',
      period_to: '2026-03-18',
      day_count: 14
    });

    const coverage = await getMonthCoverage('2026-03');

    expect(coverage).toEqual({
      periodFrom: '2026-03-05',
      periodTo: '2026-03-18',
      dayCount: 14
    });
  });
});
