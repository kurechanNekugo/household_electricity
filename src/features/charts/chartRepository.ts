import { queryAll, queryOne } from '../../db';
import { DailyUsage, HeatmapData, HeatmapPoint, MonthCoverage } from '../../types';
import { buildHeatmapData, buildHourlyProfile } from './chartTransforms';

type TotalKwhRow = {
  total: number;
};

type DailyUsageRow = {
  date: string;
  total_kwh: number;
  peak_slot_kwh: number;
};

type HeatmapPointRow = {
  date: string;
  slot_index: number;
  kwh: number;
};

type AverageSlotProfileRow = {
  slot_index: number;
  avg_kwh: number;
};

type MonthCoverageRow = {
  period_from: string | null;
  period_to: string | null;
  day_count: number;
};

const mapDailyUsageRow = (row: DailyUsageRow): DailyUsage => ({
  date: row.date,
  totalKwh: Number(row.total_kwh),
  peakSlotKwh: Number(row.peak_slot_kwh)
});

const mapHeatmapPointRow = (row: HeatmapPointRow): HeatmapPoint => ({
  date: row.date,
  slotIndex: row.slot_index,
  kwh: Number(row.kwh)
});

const mapMonthCoverageRow = (row?: MonthCoverageRow): MonthCoverage => ({
  periodFrom: row?.period_from ?? undefined,
  periodTo: row?.period_to ?? undefined,
  dayCount: Number(row?.day_count ?? 0)
});

export const getMonthlyTotalKwh = async (month: string): Promise<number> => {
  const row = await queryOne<TotalKwhRow>('SELECT COALESCE(SUM(kwh), 0) AS total FROM usage_slots WHERE substr(date, 1, 7) = ?;', [
    month
  ]);
  return Number(row?.total ?? 0);
};

export const getDailyUsage = async (month: string): Promise<DailyUsage[]> => {
  const rows = await queryAll<DailyUsageRow>(
    `SELECT date, SUM(kwh) AS total_kwh, MAX(kwh) AS peak_slot_kwh
     FROM usage_slots
     WHERE substr(date, 1, 7) = ?
     GROUP BY date
     ORDER BY date ASC;`,
    [month]
  );

  return rows.map(mapDailyUsageRow);
};

export const getHeatmapData = async (month: string): Promise<HeatmapData> => {
  const rows = await queryAll<HeatmapPointRow>(
    `SELECT date, slot_index, kwh
     FROM usage_slots
     WHERE substr(date, 1, 7) = ?
     ORDER BY date ASC, slot_index ASC;`,
    [month]
  );

  return buildHeatmapData(rows.map(mapHeatmapPointRow));
};

export const getAverageSlotProfile = async (month: string): Promise<number[]> => {
  const rows = await queryAll<AverageSlotProfileRow>(
    `SELECT slot_index, AVG(kwh) AS avg_kwh
     FROM usage_slots
     WHERE substr(date, 1, 7) = ?
     GROUP BY slot_index
     ORDER BY slot_index ASC;`,
    [month]
  );

  const values = Array(48).fill(0);
  for (const row of rows) {
    values[row.slot_index] = Number(row.avg_kwh);
  }

  return values;
};

export const getAverageHourlyProfile = async (month: string): Promise<number[]> => {
  const slotValues = await getAverageSlotProfile(month);
  return buildHourlyProfile(slotValues);
};

export const getMonthCoverage = async (month: string): Promise<MonthCoverage> => {
  const row = await queryOne<MonthCoverageRow>(
    `SELECT
       MIN(date) AS period_from,
       MAX(date) AS period_to,
       COUNT(DISTINCT date) AS day_count
     FROM usage_slots
     WHERE substr(date, 1, 7) = ?;`,
    [month]
  );

  return mapMonthCoverageRow(row);
};
