import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { ScreenHeader } from '../components/ScreenHeader';
import { ImportResultCard } from '../features/import/ImportResultCard';
import { useUsageImport } from '../features/import/useUsageImport';
import { colors, radii, shadows } from '../theme';

type Props = {
  onImported: (month?: string) => void;
};

export const ImportScreen: React.FC<Props> = ({ onImported }) => {
  const { importResult, isImporting, startImport } = useUsageImport({ onImported });

  return (
    <View>
      <ScreenHeader eyebrow="Data Intake" title="Import Data" />

      <View style={styles.heroCard}>
        <Text style={styles.heroTitle}>Import a CSV or ZIP File Into the Local Database</Text>
        <Text style={styles.heroCopy}>
          Supports CP932 and UTF-8 CSV files. If imported values conflict with existing records, you can review and overwrite them.
        </Text>
        <Pressable
          style={({ pressed }) => [styles.button, pressed ? styles.buttonPressed : null, isImporting ? styles.buttonDisabled : null]}
          onPress={startImport}
          disabled={isImporting}
          android_ripple={{ color: '#E4B66A' }}
        >
          {isImporting ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>Choose File and Import</Text>}
        </Pressable>
      </View>

      {importResult ? <ImportResultCard result={importResult} /> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: colors.cardStrong,
    borderRadius: radii.lg,
    padding: 20,
    marginBottom: 12,
    ...shadows.card
  },
  heroTitle: {
    color: '#FAF6EF',
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 8
  },
  heroCopy: {
    color: '#C7D2E1',
    lineHeight: 21,
    marginBottom: 16
  },
  button: {
    backgroundColor: colors.brand,
    borderRadius: radii.md,
    paddingVertical: 14,
    alignItems: 'center'
  },
  buttonPressed: {
    opacity: 0.84
  },
  buttonDisabled: {
    opacity: 0.6
  },
  buttonText: {
    color: '#FFF9EF',
    fontWeight: '800',
    fontSize: 15
  }
});
