import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ImportResult } from '../../types';
import { colors, radii, shadows } from '../../theme';

type Props = {
  result: ImportResult;
};

export function ImportResultCard({ result }: Props) {
  return (
    <View style={styles.resultCard}>
      <Text style={styles.resultEyebrow}>Import Result</Text>
      <Text style={styles.resultTitle}>Import Summary</Text>

      <View style={styles.metricRow}>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Inserted</Text>
          <Text style={styles.metricValue}>{result.insertedCount}</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Skipped</Text>
          <Text style={styles.metricValue}>{result.skippedCount}</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Errors</Text>
          <Text style={styles.metricValue}>{result.errorCount}</Text>
        </View>
      </View>

      <View style={styles.periodCard}>
        <Text style={styles.periodLabel}>Coverage</Text>
        <Text style={styles.periodValue}>
          {result.periodFrom ?? '-'} - {result.periodTo ?? '-'}
        </Text>
      </View>

      {result.errors.length > 0 ? (
        <ScrollView style={styles.resultArea}>
          {result.errors.slice(0, 20).map((importError, index) => (
            <Text key={`${importError.fileName}-${importError.line}-${index}`} style={styles.errorText}>
              {importError.fileName} line {importError.line}: {importError.message}
            </Text>
          ))}
        </ScrollView>
      ) : (
        <Text style={styles.successText}>No errors were reported.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  resultCard: {
    backgroundColor: '#FCFAF5',
    borderRadius: radii.lg,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(38, 65, 95, 0.08)',
    ...shadows.soft
  },
  resultEyebrow: {
    color: colors.textMuted,
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 4
  },
  resultTitle: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 12
  },
  metricRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap'
  },
  metricBox: {
    flex: 1,
    minWidth: 92,
    borderRadius: radii.md,
    backgroundColor: '#F2EEE7',
    padding: 14
  },
  metricLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    marginBottom: 6
  },
  metricValue: {
    color: colors.textPrimary,
    fontSize: 28,
    fontWeight: '900'
  },
  periodCard: {
    marginTop: 12,
    borderRadius: radii.md,
    backgroundColor: colors.warningSoft,
    padding: 14
  },
  periodLabel: {
    color: colors.brandDeep,
    fontSize: 12,
    marginBottom: 4
  },
  periodValue: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '800'
  },
  resultArea: {
    marginTop: 12,
    maxHeight: 240
  },
  errorText: {
    color: colors.danger,
    marginTop: 4,
    lineHeight: 20
  },
  successText: {
    marginTop: 12,
    color: colors.success,
    fontWeight: '700'
  }
});
