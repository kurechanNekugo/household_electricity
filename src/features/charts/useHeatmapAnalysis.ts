import { useEffect, useMemo, useState } from 'react';
import { getAverageHourlyProfile, getAverageSlotProfile, getHeatmapData, getMonthCoverage } from '../../services';
import { buildHeatmapSummaryText } from './chartTransforms';

type HeatmapDataSet = {
  dates: string[];
  matrix: number[][];
  max: number;
};

type Coverage = {
  periodFrom?: string;
  periodTo?: string;
  dayCount: number;
};

type UseHeatmapAnalysisResult = {
  coverage: Coverage;
  hasData: boolean;
  heatmapData: HeatmapDataSet;
  hourlyProfile: number[];
  slotProfile: number[];
  summaryText: string | null;
};

const EMPTY_HEATMAP_DATA: HeatmapDataSet = {
  dates: [],
  matrix: [],
  max: 0
};

const EMPTY_COVERAGE: Coverage = {
  dayCount: 0
};

export function useHeatmapAnalysis(month: string): UseHeatmapAnalysisResult {
  const [heatmapData, setHeatmapData] = useState<HeatmapDataSet>(EMPTY_HEATMAP_DATA);
  const [slotProfile, setSlotProfile] = useState<number[]>([]);
  const [hourlyProfile, setHourlyProfile] = useState<number[]>([]);
  const [coverage, setCoverage] = useState<Coverage>(EMPTY_COVERAGE);

  useEffect(() => {
    let isActive = true;

    const load = async () => {
      const [nextHeatmapData, nextSlotProfile, nextHourlyProfile, nextCoverage] = await Promise.all([
        getHeatmapData(month),
        getAverageSlotProfile(month),
        getAverageHourlyProfile(month),
        getMonthCoverage(month)
      ]);

      if (!isActive) {
        return;
      }

      setHeatmapData(nextHeatmapData);
      setSlotProfile(nextSlotProfile);
      setHourlyProfile(nextHourlyProfile);
      setCoverage(nextCoverage);
    };

    load();

    return () => {
      isActive = false;
    };
  }, [month]);

  const summaryText = useMemo(() => buildHeatmapSummaryText(hourlyProfile), [hourlyProfile]);

  return {
    coverage,
    hasData: heatmapData.dates.length > 0,
    heatmapData,
    hourlyProfile,
    slotProfile,
    summaryText
  };
}
