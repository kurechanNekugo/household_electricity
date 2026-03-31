import dayjs from 'dayjs';
import { queryAll } from '../../db';

type MonthRow = {
  month: string;
};

export const getAvailableMonths = async (): Promise<string[]> => {
  const rows = await queryAll<MonthRow>("SELECT DISTINCT substr(date, 1, 7) AS month FROM usage_slots ORDER BY month DESC;");
  return rows.map((row) => row.month);
};

export const getPreviousMonth = (month: string): string => dayjs(`${month}-01`).subtract(1, 'month').format('YYYY-MM');

export const getLatestMonth = async (): Promise<string> => {
  const months = await getAvailableMonths();
  if (months.length > 0) {
    return months[0];
  }

  return dayjs().format('YYYY-MM');
};
