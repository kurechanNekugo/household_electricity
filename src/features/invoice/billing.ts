import { InvoiceFormValues } from './types';
import { BillSummary, InvoiceBreakdown } from '../../types';

export const parseYenInput = (value: string): number => {
  const parsedValue = Number(value.replace(/,/g, ''));
  return Number.isFinite(parsedValue) ? Math.trunc(parsedValue) : 0;
};

export const toInvoiceFormValues = (invoice: InvoiceBreakdown): InvoiceFormValues => ({
  baseFeeYen: String(invoice.baseFeeYen),
  energyFeeYen: String(invoice.energyFeeYen),
  fuelAdjYen: String(invoice.fuelAdjYen),
  renewableSurchargeYen: String(invoice.renewableSurchargeYen),
  otherAdjustmentsYen: String(invoice.otherAdjustmentsYen),
  billedTotalYen: String(invoice.billedTotalYen)
});

export const toInvoicePayload = (month: string, fields: InvoiceFormValues): InvoiceBreakdown => ({
  month,
  baseFeeYen: parseYenInput(fields.baseFeeYen),
  energyFeeYen: parseYenInput(fields.energyFeeYen),
  fuelAdjYen: parseYenInput(fields.fuelAdjYen),
  renewableSurchargeYen: parseYenInput(fields.renewableSurchargeYen),
  otherAdjustmentsYen: parseYenInput(fields.otherAdjustmentsYen),
  billedTotalYen: parseYenInput(fields.billedTotalYen)
});

export const calculateComputedTotalYen = (invoice: Partial<InvoiceBreakdown> | null): number =>
  (invoice?.baseFeeYen ?? 0) +
  (invoice?.energyFeeYen ?? 0) +
  (invoice?.fuelAdjYen ?? 0) +
  (invoice?.renewableSurchargeYen ?? 0) +
  (invoice?.otherAdjustmentsYen ?? 0);

export const createBillSummary = (month: string, invoice: InvoiceBreakdown | null): BillSummary => {
  const billedTotalYen = invoice?.billedTotalYen ?? 0;
  const computedTotalYen = calculateComputedTotalYen(invoice);
  const diffYen = computedTotalYen - billedTotalYen;

  return {
    month,
    computedTotalYen,
    billedTotalYen,
    diffYen,
    isMatched: diffYen === 0 && billedTotalYen > 0
  };
};
