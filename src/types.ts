export type UsageSlot = {
  date: string;
  slotIndex: number;
  kwh: number;
};

export type DailyUsage = {
  date: string;
  totalKwh: number;
  peakSlotKwh: number;
};

export type HeatmapPoint = {
  date: string;
  slotIndex: number;
  kwh: number;
};

export type HeatmapData = {
  dates: string[];
  matrix: number[][];
  max: number;
};

export type MonthCoverage = {
  periodFrom?: string;
  periodTo?: string;
  dayCount: number;
};

export type InvoiceBreakdown = {
  month: string;
  baseFeeYen: number;
  energyFeeYen: number;
  fuelAdjYen: number;
  renewableSurchargeYen: number;
  otherAdjustmentsYen: number;
  billedTotalYen: number;
};

export type BillSummary = {
  month: string;
  computedTotalYen: number;
  billedTotalYen: number;
  diffYen: number;
  isMatched: boolean;
};

export type ImportError = {
  fileName: string;
  line: number;
  message: string;
};

export type ConflictSlot = UsageSlot & {
  existingKwh: number;
};

export type ImportResult = {
  insertedCount: number;
  skippedCount: number;
  errorCount: number;
  periodFrom?: string;
  periodTo?: string;
  errors: ImportError[];
  conflicts: ConflictSlot[];
};
