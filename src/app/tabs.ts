export type TabKey = 'dashboard' | 'daily' | 'heatmap' | 'invoice' | 'import';

export type AppTab = {
  key: TabKey;
  label: string;
  short: string;
};

export const APP_TABS: AppTab[] = [
  { key: 'dashboard', label: 'Overview', short: 'Summary' },
  { key: 'daily', label: 'Daily Curve', short: 'Daily' },
  { key: 'heatmap', label: 'Load Map', short: 'Map' },
  { key: 'invoice', label: 'Billing', short: 'Bill' },
  { key: 'import', label: 'Ingest', short: 'Import' }
];
