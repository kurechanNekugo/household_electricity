import { ConflictSlot, ImportError, ImportResult } from './types';
import { decodeImportedText, parseUsageCsv } from './features/import/csvParser';
import { loadImportFileSources } from './features/import/fileSources';
import { persistUsageSlots, saveImportHistory } from './features/import/importRepository';

type ImportOptions = {
  overwriteConflicts?: boolean;
};

export const importUsageFile = async (fileUri: string, options?: ImportOptions): Promise<ImportResult> => {
  const overwriteConflicts = options?.overwriteConflicts ?? false;
  const startedAt = new Date().toISOString();

  const errors: ImportError[] = [];
  const conflicts: ConflictSlot[] = [];
  let insertedCount = 0;
  let skippedCount = 0;
  let periodFrom: string | undefined;
  let periodTo: string | undefined;

  const { fileName, sources } = await loadImportFileSources(fileUri, errors);

  for (const source of sources) {
    const decodedText = decodeImportedText(source.bytes);
    const parsedUsageCsv = parseUsageCsv(source.name, decodedText, errors);

    if (!periodFrom && parsedUsageCsv.periodFrom) {
      periodFrom = parsedUsageCsv.periodFrom;
    }
    if (!periodTo && parsedUsageCsv.periodTo) {
      periodTo = parsedUsageCsv.periodTo;
    }

    const persistedResult = await persistUsageSlots({
      conflicts,
      overwriteConflicts,
      skippedCount,
      sourceFileName: source.name,
      startedAt,
      usageSlots: parsedUsageCsv.slots
    });

    insertedCount += persistedResult.insertedCount;
    skippedCount = persistedResult.skippedCount;
  }

  const finishedAt = new Date().toISOString();
  await saveImportHistory(fileName, startedAt, finishedAt, insertedCount, skippedCount, errors);

  return {
    insertedCount,
    skippedCount,
    errorCount: errors.length,
    periodFrom,
    periodTo,
    errors,
    conflicts
  };
};
