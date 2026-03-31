import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { EmptyStateCard } from '../components/EmptyStateCard';
import { HeatmapChart } from '../components/HeatmapChart';
import { HourlyBarsChart } from '../components/HourlyBarsChart';
import { ScreenHeader } from '../components/ScreenHeader';
import { SlotLineChart } from '../components/SlotLineChart';
import { useHeatmapAnalysis } from '../features/charts/useHeatmapAnalysis';
import { colors, radii, shadows } from '../theme';

type Props = {
  month: string;
};

export const HeatmapScreen: React.FC<Props> = ({ month }) => {
  const { coverage, hasData, heatmapData, hourlyProfile, slotProfile, summaryText } = useHeatmapAnalysis(month);

  return (
    <View>
      <ScreenHeader eyebrow="Load Distribution" title="Load Distribution" />
      {hasData ? (
        <>
          <View style={styles.coverageCard}>
            <Text style={styles.cardEyebrow}>Coverage</Text>
            <Text style={styles.cardTitle}>Coverage Window</Text>
            <View style={styles.coverageRow}>
              <View style={styles.coverageMetric}>
                <Text style={styles.coverageLabel}>Date Range</Text>
                <Text style={styles.coverageValue}>
                  {coverage.periodFrom} - {coverage.periodTo}
                </Text>
              </View>
              <View style={styles.coverageMetric}>
                <Text style={styles.coverageLabel}>Days</Text>
                <Text style={styles.coverageValue}>{coverage.dayCount} days</Text>
              </View>
            </View>
            <Text style={styles.noteText}>This view is built from imported usage data and shows the averaged load profile for the selected month.</Text>
          </View>

          <View style={styles.copyBlock}>
            <Text style={styles.sectionEyebrow}>Rhythm</Text>
            <Text style={styles.sectionTitle}>Average 30-Minute Trend</Text>
            <Text style={styles.sectionText}>Use the slot-level curve to see when demand tends to rise during the day.</Text>
          </View>
          <SlotLineChart title="Average Usage by 30-Minute Slot" values={slotProfile} />

          <View style={styles.copyBlock}>
            <Text style={styles.sectionEyebrow}>Intensity</Text>
            <Text style={styles.sectionTitle}>Hourly Intensity</Text>
            <Text style={styles.sectionText}>The hourly summary helps identify broader peak periods at a glance.</Text>
          </View>
          <HourlyBarsChart values={hourlyProfile} />

          <View style={styles.summaryCard}>
            <Text style={styles.summaryEyebrow}>Insight</Text>
            <Text style={styles.summaryTitle}>Profile Summary</Text>
            <Text style={styles.summaryText}>{summaryText ?? 'There is not enough information yet to summarize the average profile.'}</Text>
            <Text style={styles.summaryNote}>This summary does not account for holidays or seasonal adjustments, so treat it as directional guidance.</Text>
          </View>

          <View style={styles.copyBlock}>
            <Text style={styles.sectionEyebrow}>Spread</Text>
            <Text style={styles.sectionTitle}>Day-to-Day Variation</Text>
            <Text style={styles.sectionText}>Use the heatmap to compare how each day behaves across the full set of time slots.</Text>
          </View>
          <HeatmapChart dates={heatmapData.dates} matrix={heatmapData.matrix} max={heatmapData.max} />
        </>
      ) : (
        <EmptyStateCard body="Import a CSV or ZIP file to see time-of-day load distribution here." title="No data available" />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  coverageCard: {
    backgroundColor: colors.cardStrong,
    borderRadius: radii.lg,
    padding: 20,
    marginBottom: 12,
    ...shadows.card
  },
  coverageRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
    marginTop: 10,
    marginBottom: 8
  },
  coverageMetric: {
    flex: 1,
    minWidth: 140,
    borderRadius: radii.md,
    padding: 14,
    backgroundColor: 'rgba(250, 246, 239, 0.08)'
  },
  coverageLabel: {
    color: '#A7B8CB',
    fontSize: 12,
    marginBottom: 6
  },
  coverageValue: {
    color: '#FAF6EF',
    fontSize: 18,
    fontWeight: '800'
  },
  cardEyebrow: {
    color: '#A7B8CB',
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 4
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FAF6EF'
  },
  noteText: {
    color: '#B7C3D2',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4
  },
  copyBlock: {
    marginBottom: 8,
    marginTop: 4
  },
  sectionEyebrow: {
    color: colors.textMuted,
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 2
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.textPrimary
  },
  sectionText: {
    color: colors.textSecondary,
    marginTop: 4,
    lineHeight: 21
  },
  summaryCard: {
    backgroundColor: '#FCFAF5',
    borderRadius: radii.lg,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(38, 65, 95, 0.08)',
    ...shadows.soft
  },
  summaryEyebrow: {
    color: colors.textMuted,
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 4
  },
  summaryTitle: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '800'
  },
  summaryText: {
    color: colors.textPrimary,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 6
  },
  summaryNote: {
    color: colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 8
  }
});
