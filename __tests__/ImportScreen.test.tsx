import React from 'react';
import { beforeEach, describe, expect, jest, test } from '@jest/globals';
import { ActivityIndicator, Alert } from 'react-native';
import { act, create } from 'react-test-renderer';
import * as DocumentPicker from 'expo-document-picker';
import { ImportScreen } from '../src/screens/ImportScreen';
import * as importer from '../src/importer';

jest.mock('expo-document-picker', () => ({
  getDocumentAsync: jest.fn()
}));

jest.mock('../src/importer', () => ({
  importUsageFile: jest.fn()
}));

const mockedGetDocumentAsync = jest.mocked(DocumentPicker.getDocumentAsync);
const mockedImportUsageFile = jest.mocked(importer.importUsageFile);
const mockedAlert = jest.spyOn(Alert, 'alert');

const pickImportButton = (root: { findAll: (predicate: (node: { props: Record<string, unknown> }) => boolean) => Array<{ props: Record<string, unknown> }> }) =>
  root.findAll((node) => typeof node.props.onPress === 'function')[0];

const createDeferred = <T,>() => {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
};

describe('ImportScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('uses periodTo month when available', async () => {
    const onImported = jest.fn();
    mockedGetDocumentAsync.mockResolvedValue({
      canceled: false,
      assets: [{ uri: 'file:///usage.csv', name: 'usage.csv', mimeType: 'text/csv', size: 100, lastModified: 0 }]
    });
    mockedImportUsageFile.mockResolvedValue({
      insertedCount: 10,
      skippedCount: 0,
      errorCount: 0,
      periodFrom: '2026-01-15',
      periodTo: '2026-02-14',
      errors: [],
      conflicts: []
    });

    let renderer: ReturnType<typeof create>;
    await act(async () => {
      renderer = create(<ImportScreen onImported={onImported} />);
    });

    await act(async () => {
      await (pickImportButton(renderer!.root).props.onPress as () => Promise<void>)();
    });

    expect(onImported).toHaveBeenCalledWith('2026-02');
  });

  test('falls back to periodFrom month when periodTo is unavailable', async () => {
    const onImported = jest.fn();
    mockedGetDocumentAsync.mockResolvedValue({
      canceled: false,
      assets: [{ uri: 'file:///usage.csv', name: 'usage.csv', mimeType: 'text/csv', size: 100, lastModified: 0 }]
    });
    mockedImportUsageFile.mockResolvedValue({
      insertedCount: 10,
      skippedCount: 0,
      errorCount: 0,
      periodFrom: '2026-03-01',
      periodTo: undefined,
      errors: [],
      conflicts: []
    });

    let renderer: ReturnType<typeof create>;
    await act(async () => {
      renderer = create(<ImportScreen onImported={onImported} />);
    });

    await act(async () => {
      await (pickImportButton(renderer!.root).props.onPress as () => Promise<void>)();
    });

    expect(onImported).toHaveBeenCalledWith('2026-03');
  });

  test('does not pass a month when neither periodTo nor periodFrom is available', async () => {
    const onImported = jest.fn();
    mockedGetDocumentAsync.mockResolvedValue({
      canceled: false,
      assets: [{ uri: 'file:///usage.csv', name: 'usage.csv', mimeType: 'text/csv', size: 100, lastModified: 0 }]
    });
    mockedImportUsageFile.mockResolvedValue({
      insertedCount: 10,
      skippedCount: 0,
      errorCount: 0,
      periodFrom: undefined,
      periodTo: undefined,
      errors: [],
      conflicts: []
    });

    let renderer: ReturnType<typeof create>;
    await act(async () => {
      renderer = create(<ImportScreen onImported={onImported} />);
    });

    await act(async () => {
      await (pickImportButton(renderer!.root).props.onPress as () => Promise<void>)();
    });

    expect(onImported).toHaveBeenCalledWith(undefined);
  });

  test('shows conflict alert and keeps loading during overwrite re-import', async () => {
    const onImported = jest.fn();
    const overwriteDeferred = createDeferred<{
      insertedCount: number;
      skippedCount: number;
      errorCount: number;
      periodFrom?: string;
      periodTo?: string;
      errors: [];
      conflicts: [];
    }>();

    mockedGetDocumentAsync.mockResolvedValue({
      canceled: false,
      assets: [{ uri: 'file:///usage.csv', name: 'usage.csv', mimeType: 'text/csv', size: 100, lastModified: 0 }]
    });
    mockedImportUsageFile
      .mockResolvedValueOnce({
        insertedCount: 0,
        skippedCount: 1,
        errorCount: 0,
        periodFrom: '2026-04-01',
        periodTo: '2026-04-30',
        errors: [],
        conflicts: [{ date: '2026-04-01', slotIndex: 0, kwh: 1.2, existingKwh: 0.8 }]
      })
      .mockImplementationOnce(() => overwriteDeferred.promise);

    let renderer: ReturnType<typeof create>;
    await act(async () => {
      renderer = create(<ImportScreen onImported={onImported} />);
    });

    await act(async () => {
      await (pickImportButton(renderer!.root).props.onPress as () => Promise<void>)();
    });

    expect(mockedAlert).toHaveBeenCalled();
    const alertButtons = mockedAlert.mock.calls[0]?.[2] as Array<{ text: string; onPress?: () => void | Promise<void> }>;
    const overwriteButton = alertButtons.find((button) => button.text === 'Overwrite');
    expect(overwriteButton).toBeDefined();

    await act(async () => {
      void overwriteButton?.onPress?.();
      await Promise.resolve();
    });

    expect(renderer!.root.findAllByType(ActivityIndicator)).toHaveLength(1);

    await act(async () => {
      overwriteDeferred.resolve({
        insertedCount: 1,
        skippedCount: 0,
        errorCount: 0,
        periodFrom: '2026-04-01',
        periodTo: '2026-04-30',
        errors: [],
        conflicts: []
      });
      await overwriteDeferred.promise;
    });

    expect(renderer!.root.findAllByType(ActivityIndicator)).toHaveLength(0);
    expect(onImported).toHaveBeenLastCalledWith('2026-04');
  });
});
