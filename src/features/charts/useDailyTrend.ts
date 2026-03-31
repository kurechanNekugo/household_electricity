import { useEffect, useMemo, useState } from 'react';
import { getDailyUsage } from '../../services';
import { DailyUsage } from '../../types';
import { buildDailyTrendChartData, buildDailyTrendStats, DailyTrendChartData, DailyTrendStats } from './chartTransforms';

type UseDailyTrendResult = {
  chartData: DailyTrendChartData;
  rows: DailyUsage[];
  stats: DailyTrendStats | null;
};

export function useDailyTrend(month: string): UseDailyTrendResult {
  const [rows, setRows] = useState<DailyUsage[]>([]);

  useEffect(() => {
    let isActive = true;

    const loadRows = async () => {
      const nextRows = await getDailyUsage(month);
      if (isActive) {
        setRows(nextRows);
      }
    };

    loadRows();

    return () => {
      isActive = false;
    };
  }, [month]);

  const chartData = useMemo(() => buildDailyTrendChartData(rows), [rows]);
  const stats = useMemo(() => buildDailyTrendStats(rows), [rows]);

  return {
    chartData,
    rows,
    stats
  };
}
