import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, shadows } from '../theme';
import { formatHourLabel, HOUR_LABEL_STOPS } from '../features/charts/timeSlots';

type Props = {
  values: number[];
};

export const HourlyBarsChart: React.FC<Props> = ({ values }) => {
  const maxValue = Math.max(...values, 0.1);

  return (
    <View style={styles.card}>
      <Text style={styles.eyebrow}>Hourly Profile</Text>
      <Text style={styles.title}>Hourly Usage Profile</Text>
      <View style={styles.metaRow}>
        <Text style={styles.axisGuide}>Y-axis: Avg usage (kWh / 30 min avg)</Text>
        <Text style={styles.axisGuide}>Peak: {maxValue.toFixed(2)} kWh</Text>
      </View>
      <Text style={styles.axisGuide}>X-axis: Time of day</Text>
      <View style={styles.chartFrame}>
        <View style={styles.chartRow}>
          {values.map((value, index) => {
            const heightRatio = value / maxValue;
            const isPeak = value === maxValue && maxValue > 0;
            return (
              <View key={`hour-${index}`} style={styles.barWrapper}>
                <View style={[styles.bar, isPeak ? styles.barPeak : null, { height: `${Math.max(8, heightRatio * 100)}%` }]} />
              </View>
            );
          })}
        </View>
      </View>
      <View style={styles.footer}>
        {HOUR_LABEL_STOPS.map((hour) => (
          <Text key={hour} style={styles.footerText}>
            {formatHourLabel(hour)}
          </Text>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FCFAF5',
    borderRadius: radii.lg,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(38, 65, 95, 0.08)',
    ...shadows.soft
  },
  eyebrow: {
    color: colors.textMuted,
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 4
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: 6
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    flexWrap: 'wrap'
  },
  axisGuide: {
    color: colors.textSecondary,
    fontSize: 12,
    marginBottom: 2
  },
  chartFrame: {
    backgroundColor: '#F2EEE7',
    borderRadius: radii.md,
    padding: 14,
    marginTop: 8
  },
  chartRow: {
    height: 156,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4
  },
  barWrapper: {
    flex: 1,
    height: '100%',
    justifyContent: 'flex-end'
  },
  bar: {
    width: '100%',
    backgroundColor: '#26415F',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6
  },
  barPeak: {
    backgroundColor: '#D79E45'
  },
  footer: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  footerText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '700'
  }
});
