import { Alert } from 'react-native';
import { useState } from 'react';
import * as DocumentPicker from 'expo-document-picker';
import { importUsageFile } from '../../importer';
import { ImportResult } from '../../types';

type UseUsageImportOptions = {
  onImported: (month?: string) => void;
};

type UseUsageImportResult = {
  importResult: ImportResult | null;
  isImporting: boolean;
  startImport: () => Promise<void>;
};

const resolveImportedMonth = (result: ImportResult): string | undefined =>
  (result.periodTo ?? result.periodFrom)?.slice(0, 7);

const getErrorMessage = (error: unknown): string =>
  error instanceof Error ? error.message : 'An unexpected error occurred during import.';

export function useUsageImport({ onImported }: UseUsageImportOptions): UseUsageImportResult {
  const [importResult, setImportResult] = useState<ImportResult | null>(null);
  const [isImporting, setIsImporting] = useState(false);

  const applyImportResult = (result: ImportResult) => {
    setImportResult(result);
    onImported(resolveImportedMonth(result));
  };

  const runImportFromUri = async (fileUri: string, overwriteConflicts: boolean) => {
    const importedUsage = await importUsageFile(fileUri, { overwriteConflicts });
    applyImportResult(importedUsage);
    return importedUsage;
  };

  const handleOverwriteImport = async (fileUri: string) => {
    try {
      setIsImporting(true);
      await runImportFromUri(fileUri, true);
    } catch (rerunError) {
      Alert.alert('Overwrite Error', getErrorMessage(rerunError));
    } finally {
      setIsImporting(false);
    }
  };

  const startImport = async () => {
    if (isImporting) {
      return;
    }

    try {
      setIsImporting(true);
      const pickedDocument = await DocumentPicker.getDocumentAsync({
        type: ['text/csv', 'application/zip', '*/*']
      });

      if (pickedDocument.canceled) {
        return;
      }

      const fileUri = pickedDocument.assets[0]?.uri;
      if (!fileUri) {
        Alert.alert('File Selection Error', 'The selected file could not be read.');
        return;
      }

      const importedUsage = await runImportFromUri(fileUri, false);
      if (importedUsage.conflicts.length === 0) {
        return;
      }

      Alert.alert(
        'Conflicting Data Found',
        `${importedUsage.conflicts.length} existing records are different. Do you want to overwrite them?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Overwrite',
            onPress: async () => {
              await handleOverwriteImport(fileUri);
            }
          }
        ]
      );
    } catch (error) {
      Alert.alert('Import Error', getErrorMessage(error));
    } finally {
      setIsImporting(false);
    }
  };

  return {
    importResult,
    isImporting,
    startImport
  };
}
