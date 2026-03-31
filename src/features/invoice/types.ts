export type InvoiceFieldKey =
  | 'baseFeeYen'
  | 'energyFeeYen'
  | 'fuelAdjYen'
  | 'renewableSurchargeYen'
  | 'otherAdjustmentsYen'
  | 'billedTotalYen';

export type InvoiceFormValues = Record<InvoiceFieldKey, string>;

export type InvoiceFieldDefinition = {
  key: InvoiceFieldKey;
  label: string;
};

export const INVOICE_FIELD_DEFINITIONS: InvoiceFieldDefinition[] = [
  { key: 'baseFeeYen', label: 'Base Fee' },
  { key: 'energyFeeYen', label: 'Energy Fee' },
  { key: 'fuelAdjYen', label: 'Fuel Adjustment' },
  { key: 'renewableSurchargeYen', label: 'Renewable Surcharge' },
  { key: 'otherAdjustmentsYen', label: 'Other Adjustments' },
  { key: 'billedTotalYen', label: 'Billed Total' }
];

export const DEFAULT_INVOICE_FORM_VALUES: InvoiceFormValues = {
  baseFeeYen: '0',
  energyFeeYen: '0',
  fuelAdjYen: '0',
  renewableSurchargeYen: '0',
  otherAdjustmentsYen: '0',
  billedTotalYen: '0'
};
