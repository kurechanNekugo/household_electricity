import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { colors, radii, shadows } from '../theme';
import { formatSlotLabel, SLOT_LABEL_STOPS } from '../features/charts/timeSlots';

type Props = {
  title: string;
  values: number[];
};

const chartWidth = 960;
const chartHeight = 220;
const padding = 20;

const buildLinePath = (values: number[], maxValue: number): string => {
  if (values.length === 0) return '';
  return values
    .map((value, index) => {
      const x = padding + (index * (chartWidth - padding * 2)) / (values.length - 1 || 1);
      const y = chartHeight - padding - (value / (maxValue || 1)) * (chartHeight - padding * 2);
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');
};

const buildAreaPath = (linePath: string, values: number[]): string => {
  if (!linePath || values.length === 0) return '';
  return `${linePath} L ${chartWidth - padding} ${chartHeight - padding} L ${padding} ${chartHeight - padding} Z`;
};

const xPositionForIndex = (index: number, total: number): number => padding + (index * (chartWidth - padding * 2)) / (total - 1 || 1);

export const SlotLineChart: React.FC<Props> = ({ title, values }) => {
  const maxValue = Math.max(...values, 0.1);
  const linePath = buildLinePath(values, maxValue);
  const areaPath = buildAreaPath(linePath, values);

  return (
    <View style={styles.card}>
      <Text style={styles.eyebrow}>Slot Curve</Text>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.metaRow}>
        <Text style={styles.axisGuide}>Y-axis: Avg usage (kWh / 30 min)</Text>
        <Text style={styles.axisGuide}>Peak: {maxValue.toFixed(2)} kWh</Text>
      </View>
      <Text style={styles.axisGuide}>X-axis: Time of day</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          <View style={styles.canvasWrap}>
            <Svg width={chartWidth} height={chartHeight}>
              <Defs>
                <LinearGradient id="slotGradient" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor="#D7A24B" stopOpacity="0.46" />
                  <Stop offset="1" stopColor="#26415F" stopOpacity="0.08" />
                </LinearGradient>
              </Defs>
              <Path d={areaPath} fill="url(#slotGradient)" />
              <Path d={linePath} stroke="#1A304B" strokeWidth={3.5} fill="none" />
            </Svg>
          </View>
          <View style={styles.footerTrack}>
            {SLOT_LABEL_STOPS.map((slotIndex) => (
              <Text
                key={slotIndex}
                style={[
                  styles.footerText,
                  {
                    left: xPositionForIndex(slotIndex, values.length || 48) - 18
                  }
                ]}
              >
                {formatSlotLabel(slotIndex)}
              </Text>
            ))}
          </View>
        </View>
      </ScrollView>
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
  canvasWrap: {
    backgroundColor: '#F2EEE7',
    borderRadius: radii.md,
    paddingVertical: 8,
    marginTop: 8
  },
  footerTrack: {
    height: 22,
    marginTop: 8,
    position: 'relative',
    width: chartWidth
  },
  footerText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
    position: 'absolute'
  }
});
