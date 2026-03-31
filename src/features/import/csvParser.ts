import dayjs from 'dayjs';
import { Buffer } from 'buffer';
import iconv from 'iconv-lite';
import { ImportError, UsageSlot } from '../../types';

const DATE_YYYYMMDD = /^\d{8}$/;

export type ParsedUsageCsv = {
  slots: UsageSlot[];
  periodFrom?: string;
  periodTo?: string;
};

export const toIsoDate = (value: string): string => {
  if (!DATE_YYYYMMDD.test(value)) {
    throw new Error('Invalid date format.');
  }

  const formatted = `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}`;
  if (!dayjs(formatted).isValid()) {
    throw new Error('Date value is not valid.');
  }

  return formatted;
};

export const decodeImportedText = (bytes: Uint8Array): string => {
  const cp932Text = iconv.decode(Buffer.from(bytes), 'cp932');
  if (cp932Text.includes('ご利用年月日')) {
    return cp932Text;
  }

  return iconv.decode(Buffer.from(bytes), 'utf8');
};

export const parseUsageCsv = (fileName: string, text: string, errors: ImportError[]): ParsedUsageCsv => {
  const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length < 4) {
    errors.push({ fileName, line: 1, message: 'The CSV file does not contain enough rows.' });
    return { slots: [] };
  }

  const periodColumns = lines[1].split(',');
  const rawFrom = periodColumns[1]?.trim();
  const rawTo = periodColumns[2]?.trim();

  let periodFrom: string | undefined;
  let periodTo: string | undefined;
  try {
    if (rawFrom) {
      periodFrom = toIsoDate(rawFrom);
    }
    if (rawTo) {
      periodTo = toIsoDate(rawTo);
    }
  } catch {
    errors.push({ fileName, line: 2, message: 'Failed to parse the coverage period.' });
  }

  const slots: UsageSlot[] = [];

  for (let i = 3; i < lines.length; i += 1) {
    const lineNumber = i + 1;
    const columns = lines[i].split(',').map((value) => value.trim());
    if (columns.length !== 49) {
      errors.push({ fileName, line: lineNumber, message: `Unexpected column count (${columns.length}).` });
      continue;
    }

    const rawDate = columns[0];
    let date: string;
    try {
      date = toIsoDate(rawDate);
    } catch {
      errors.push({ fileName, line: lineNumber, message: `Invalid date: ${rawDate}` });
      continue;
    }

    let hasError = false;
    const rowSlots: UsageSlot[] = [];
    for (let slotIndex = 0; slotIndex < 48; slotIndex += 1) {
      const rawKwh = columns[slotIndex + 1];
      const kwh = Number(rawKwh);
      if (Number.isNaN(kwh) || kwh < 0) {
        hasError = true;
        errors.push({
          fileName,
          line: lineNumber,
          message: `Invalid value for slot ${slotIndex}: ${rawKwh}`
        });
        break;
      }

      rowSlots.push({ date, slotIndex, kwh });
    }

    if (!hasError) {
      slots.push(...rowSlots);
    }
  }

  return { slots, periodFrom, periodTo };
};
