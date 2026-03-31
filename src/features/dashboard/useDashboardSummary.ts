import { useEffect, useMemo, useState } from 'react';
import { calculateBill, getMonthlyTotalKwh, getPreviousMonth } from '../../services';
import { BillSummary } from '../../types';

type BillingStatusTone = 'pending' | 'ok' | 'warning';

type MonthComparisonChartData = {
  labels: string[];
  values: number[];
};

type UseDashboardSummaryResult = {
  bill: BillSummary | null;
  billingStatusLabel: string;
  billingStatusTone: BillingStatusTone;
  chartData: MonthComparisonChartData;
  deltaLabel: string;
  previousMonthTotalKwh: number;
  totalMonthKwh: number;
};

const buildDeltaLabel = (totalMonthKwh: number, previousMonthTotalKwh: number): string => {
  if (previousMonthTotalKwh === 0) {
    return totalMonthKwh === 0 ? '0.0%' : 'No baseline';
  }

  const delta = ((totalMonthKwh - previousMonthTotalKwh) / previousMonthTotalKwh) * 100;
  return `${delta >= 0 ? '+' : ''}${delta.toFixed(1)}%`;
};

const buildBillingStatus = (bill: BillSummary | null): { label: string; tone: BillingStatusTone } => {
  if (!bill || !bill.billedTotalYen) {
    return { label: 'Pending', tone: 'pending' };
  }

  return bill.isMatched ? { label: 'Matched', tone: 'ok' } : { label: 'Mismatch', tone: 'warning' };
};

export function useDashboardSummary(month: string): UseDashboardSummaryResult {
  const [totalMonthKwh, setTotalMonthKwh] = useState(0);
  const [previousMonthTotalKwh, setPreviousMonthTotalKwh] = useState(0);
  const [bill, setBill] = useState<BillSummary | null>(null);

  useEffect(() => {
    let isActive = true;

    const loadSummary = async () => {
      const [currentMonthTotal, previousMonthTotal, billSummary] = await Promise.all([
        getMonthlyTotalKwh(month),
        getMonthlyTotalKwh(getPreviousMonth(month)),
        calculateBill(month)
      ]);

      if (!isActive) {
        return;
      }

      setTotalMonthKwh(currentMonthTotal);
      setPreviousMonthTotalKwh(previousMonthTotal);
      setBill(billSummary);
    };

    loadSummary();

    return () => {
      isActive = false;
    };
  }, [month]);

  const deltaLabel = useMemo(() => buildDeltaLabel(totalMonthKwh, previousMonthTotalKwh), [previousMonthTotalKwh, totalMonthKwh]);
  const billingStatus = useMemo(() => buildBillingStatus(bill), [bill]);

  return {
    bill,
    billingStatusLabel: billingStatus.label,
    billingStatusTone: billingStatus.tone,
    chartData: {
      labels: ['Previous', 'Current'],
      values: [previousMonthTotalKwh, totalMonthKwh]
    },
    deltaLabel,
    previousMonthTotalKwh,
    totalMonthKwh
  };
}
