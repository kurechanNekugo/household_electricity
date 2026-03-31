import { DailyUsage, HeatmapData, HeatmapPoint } from '../../types';

export type DailyTrendStats = {
  min: DailyUsage;
  max: DailyUsage;
};

export type DailyTrendChartData = {
  labels: string[];
  values: number[];
};

export const buildHeatmapData = (points: HeatmapPoint[]): HeatmapData => {
  const dates = Array.from(new Set(points.map((point) => point.date)));
  const rowIndexByDate = new Map<string, number>(dates.map((date, index) => [date, index]));
  const matrix = dates.map(() => Array(48).fill(0));
  let max = 0;

  for (const point of points) {
    const rowIndex = rowIndexByDate.get(point.date);
    if (rowIndex === undefined) {
      continue;
    }

    matrix[rowIndex][point.slotIndex] = point.kwh;
    if (point.kwh > max) {
      max = point.kwh;
    }
  }

  return { dates, matrix, max };
};

export const buildHourlyProfile = (slotValues: number[]): number[] => {
  const hourlyValues: number[] = [];

  for (let hour = 0; hour < 24; hour += 1) {
    const firstSlot = slotValues[hour * 2] ?? 0;
    const secondSlot = slotValues[hour * 2 + 1] ?? 0;
    hourlyValues.push((firstSlot + secondSlot) / 2);
  }

  return hourlyValues;
};

export const buildDailyTrendChartData = (rows: DailyUsage[]): DailyTrendChartData => ({
  labels: rows.map((row) => row.date.slice(8)).filter((_, index) => index % 3 === 0),
  values: rows.map((row) => Number(row.totalKwh.toFixed(2)))
});

export const buildDailyTrendStats = (rows: DailyUsage[]): DailyTrendStats | null => {
  if (rows.length === 0) {
    return null;
  }

  const sortedRows = [...rows].sort((left, right) => left.totalKwh - right.totalKwh);
  return {
    min: sortedRows[0],
    max: sortedRows[sortedRows.length - 1]
  };
};

const describeTimeBand = (hour: number): string => {
  if (hour < 6) {
    return 'early morning';
  }
  if (hour < 10) {
    return 'morning';
  }
  if (hour < 17) {
    return 'daytime';
  }
  return 'evening';
};

export const buildHeatmapSummaryText = (hourlyProfile: number[]): string | null => {
  if (hourlyProfile.length === 0 || hourlyProfile.every((value) => value <= 0)) {
    return null;
  }

  let peakHour = 0;
  let peakValue = hourlyProfile[0] ?? 0;
  for (let hour = 1; hour < hourlyProfile.length; hour += 1) {
    const value = hourlyProfile[hour] ?? 0;
    if (value > peakValue) {
      peakValue = value;
      peakHour = hour;
    }
  }

  return `The average profile peaks around ${peakHour}:00, which points to heavier demand in the ${describeTimeBand(peakHour)}.`;
};
