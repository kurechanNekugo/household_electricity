import { execute, queryOne } from '../../db';
import { InvoiceBreakdown } from '../../types';

type InvoiceBreakdownRow = {
  month: string;
  base_fee_yen: number;
  energy_fee_yen: number;
  fuel_adj_yen: number;
  renewable_surcharge_yen: number;
  other_adjustments_yen: number;
  billed_total_yen: number;
};

const mapInvoiceBreakdownRow = (row: InvoiceBreakdownRow): InvoiceBreakdown => ({
  month: row.month,
  baseFeeYen: row.base_fee_yen,
  energyFeeYen: row.energy_fee_yen,
  fuelAdjYen: row.fuel_adj_yen,
  renewableSurchargeYen: row.renewable_surcharge_yen,
  otherAdjustmentsYen: row.other_adjustments_yen,
  billedTotalYen: row.billed_total_yen
});

export const saveInvoice = async (month: string, payload: InvoiceBreakdown): Promise<void> => {
  await execute(
    `INSERT INTO invoice_breakdowns (
      month,
      base_fee_yen,
      energy_fee_yen,
      fuel_adj_yen,
      renewable_surcharge_yen,
      other_adjustments_yen,
      billed_total_yen,
      updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(month) DO UPDATE SET
      base_fee_yen=excluded.base_fee_yen,
      energy_fee_yen=excluded.energy_fee_yen,
      fuel_adj_yen=excluded.fuel_adj_yen,
      renewable_surcharge_yen=excluded.renewable_surcharge_yen,
      other_adjustments_yen=excluded.other_adjustments_yen,
      billed_total_yen=excluded.billed_total_yen,
      updated_at=excluded.updated_at;`,
    [
      month,
      payload.baseFeeYen,
      payload.energyFeeYen,
      payload.fuelAdjYen,
      payload.renewableSurchargeYen,
      payload.otherAdjustmentsYen,
      payload.billedTotalYen,
      new Date().toISOString()
    ]
  );
};

export const loadInvoice = async (month: string): Promise<InvoiceBreakdown | null> => {
  const row = await queryOne<InvoiceBreakdownRow>('SELECT * FROM invoice_breakdowns WHERE month = ?;', [month]);
  return row ? mapInvoiceBreakdownRow(row) : null;
};
