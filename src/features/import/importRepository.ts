import { execute, queryOne } from '../../db';
import { ConflictSlot, ImportError, UsageSlot } from '../../types';

export type PersistUsageSlotsParams = {
  conflicts: ConflictSlot[];
  overwriteConflicts: boolean;
  skippedCount: number;
  sourceFileName: string;
  startedAt: string;
  usageSlots: UsageSlot[];
};

export type PersistUsageSlotsResult = {
  insertedCount: number;
  skippedCount: number;
};

export const persistUsageSlots = async ({
  conflicts,
  overwriteConflicts,
  skippedCount: initialSkippedCount,
  sourceFileName,
  usageSlots
}: PersistUsageSlotsParams): Promise<PersistUsageSlotsResult> => {
  let insertedCount = 0;
  let skippedCount = initialSkippedCount;

  for (const slot of usageSlots) {
    const existing = await queryOne<{ kwh: number }>(
      'SELECT kwh FROM usage_slots WHERE date = ? AND slot_index = ?;',
      [slot.date, slot.slotIndex]
    );

    if (!existing) {
      await execute(
        'INSERT INTO usage_slots(date, slot_index, kwh, source_file, imported_at) VALUES (?, ?, ?, ?, ?);',
        [slot.date, slot.slotIndex, slot.kwh, sourceFileName, new Date().toISOString()]
      );
      insertedCount += 1;
      continue;
    }

    if (Number(existing.kwh) === slot.kwh) {
      skippedCount += 1;
      continue;
    }

    if (overwriteConflicts) {
      await execute(
        'UPDATE usage_slots SET kwh = ?, source_file = ?, imported_at = ? WHERE date = ? AND slot_index = ?;',
        [slot.kwh, sourceFileName, new Date().toISOString(), slot.date, slot.slotIndex]
      );
      insertedCount += 1;
      continue;
    }

    skippedCount += 1;
    conflicts.push({ ...slot, existingKwh: Number(existing.kwh) });
  }

  return { insertedCount, skippedCount };
};

export const saveImportHistory = async (
  fileName: string,
  startedAt: string,
  finishedAt: string,
  insertedCount: number,
  skippedCount: number,
  errors: ImportError[]
): Promise<void> => {
  await execute(
    'INSERT INTO import_histories(file_name, started_at, finished_at, inserted_count, skipped_count, error_count) VALUES (?, ?, ?, ?, ?, ?);',
    [fileName, startedAt, finishedAt, insertedCount, skippedCount, errors.length]
  );
};
