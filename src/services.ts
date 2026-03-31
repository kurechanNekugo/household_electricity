import { getAverageHourlyProfile, getAverageSlotProfile, getDailyUsage, getHeatmapData, getMonthlyTotalKwh, getMonthCoverage } from './features/charts/chartRepository';
import { getAvailableMonths, getLatestMonth, getPreviousMonth } from './features/dashboard/monthRepository';
import { createBillSummary } from './features/invoice/billing';
import { loadInvoice, saveInvoice } from './features/invoice/invoiceRepository';

export { getAverageHourlyProfile, getAverageSlotProfile, getAvailableMonths, getDailyUsage, getHeatmapData, getLatestMonth, getMonthlyTotalKwh, getMonthCoverage, getPreviousMonth, loadInvoice, saveInvoice };

export const calculateBill = async (month: string) => {
  const invoice = await loadInvoice(month);
  return createBillSummary(month, invoice);
};
