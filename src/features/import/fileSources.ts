import { Buffer } from 'buffer';
import * as FileSystem from 'expo-file-system/legacy';
import JSZip from 'jszip';
import { ImportError } from '../../types';

export type ImportFileSource = {
  name: string;
  bytes: Uint8Array;
};

const readBytesFromUri = async (uri: string): Promise<Uint8Array> => {
  const base64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
  return Buffer.from(base64, 'base64');
};

export const loadImportFileSources = async (
  fileUri: string,
  errors: ImportError[]
): Promise<{ fileName: string; sources: ImportFileSource[] }> => {
  const fileName = fileUri.split('/').pop() ?? 'unknown';
  const lowerName = fileName.toLowerCase();
  const sources: ImportFileSource[] = [];

  if (lowerName.endsWith('.zip')) {
    const zipBytes = await readBytesFromUri(fileUri);
    const zip = await JSZip.loadAsync(zipBytes);
    const csvEntries = Object.values(zip.files).filter((entry) => !entry.dir && entry.name.toLowerCase().endsWith('.csv'));

    for (const entry of csvEntries) {
      const bytes = await entry.async('uint8array');
      sources.push({ name: entry.name, bytes });
    }

    if (csvEntries.length === 0) {
      errors.push({ fileName, line: 1, message: 'No CSV files were found in the ZIP archive.' });
    }

    return { fileName, sources };
  }

  if (lowerName.endsWith('.csv')) {
    sources.push({ name: fileName, bytes: await readBytesFromUri(fileUri) });
    return { fileName, sources };
  }

  errors.push({ fileName, line: 1, message: 'Please select a CSV file or a ZIP archive containing CSV files.' });
  return { fileName, sources };
};
