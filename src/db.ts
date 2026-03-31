import * as SQLite from 'expo-sqlite';

type SqlParam = string | number | null;

const dbPromise = SQLite.openDatabaseAsync('power_calculate.db');

const getDb = async () => dbPromise;

export const queryAll = async <T = unknown>(sql: string, params: SqlParam[] = []): Promise<T[]> => {
  const db = await getDb();
  return db.getAllAsync<T>(sql, ...params);
};

export const queryOne = async <T = unknown>(sql: string, params: SqlParam[] = []): Promise<T | undefined> => {
  const db = await getDb();
  const row = await db.getFirstAsync<T>(sql, ...params);
  return row ?? undefined;
};

export const execute = async (sql: string, params: SqlParam[] = []): Promise<void> => {
  const db = await getDb();
  await db.runAsync(sql, ...params);
};

export const initDb = async (): Promise<void> => {
  const db = await getDb();
  await db.execAsync('PRAGMA foreign_keys = ON;');

  await db.execAsync(
    `CREATE TABLE IF NOT EXISTS usage_slots (
      date TEXT NOT NULL,
      slot_index INTEGER NOT NULL,
      kwh REAL NOT NULL,
      source_file TEXT NOT NULL,
      imported_at TEXT NOT NULL,
      PRIMARY KEY (date, slot_index)
    );`
  );

  await db.execAsync(
    `CREATE TABLE IF NOT EXISTS invoice_breakdowns (
      month TEXT PRIMARY KEY,
      base_fee_yen INTEGER NOT NULL,
      energy_fee_yen INTEGER NOT NULL,
      fuel_adj_yen INTEGER NOT NULL,
      renewable_surcharge_yen INTEGER NOT NULL,
      other_adjustments_yen INTEGER NOT NULL,
      billed_total_yen INTEGER NOT NULL,
      updated_at TEXT NOT NULL
    );`
  );

  await db.execAsync(
    `CREATE TABLE IF NOT EXISTS import_histories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      file_name TEXT NOT NULL,
      started_at TEXT NOT NULL,
      finished_at TEXT NOT NULL,
      inserted_count INTEGER NOT NULL,
      skipped_count INTEGER NOT NULL,
      error_count INTEGER NOT NULL
    );`
  );
};
