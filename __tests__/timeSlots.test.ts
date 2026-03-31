import { describe, expect, test } from '@jest/globals';
import { formatHourLabel, formatSlotLabel } from '../src/features/charts/timeSlots';

describe('timeSlots', () => {
  test('formats half-hour slot labels from midnight', () => {
    expect(formatSlotLabel(0)).toBe('00:00');
    expect(formatSlotLabel(1)).toBe('00:30');
    expect(formatSlotLabel(12)).toBe('06:00');
    expect(formatSlotLabel(47)).toBe('23:30');
  });

  test('formats hour labels', () => {
    expect(formatHourLabel(0)).toBe('00:00');
    expect(formatHourLabel(6)).toBe('06:00');
    expect(formatHourLabel(23)).toBe('23:00');
  });
});
