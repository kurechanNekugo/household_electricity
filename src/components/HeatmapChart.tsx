import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { colors, radii, shadows } from '../theme';
import { formatSlotLabel, SLOT_LABEL_STOPS } from '../features/charts/timeSlots';

type Props = {
  dates: string[];
  matrix: number[][];
  max: number;
};

const cell = 10;
const gap = 3;

const colorForValue = (value: number, max: number): string => {
  if (max <= 0) {
    return '#EEF2F7';
  }
  const ratio = Math.max(0, Math.min(1, value / max));
  const red = Math.round(247 - 63 * ratio);
  const green = Math.round(242 - 109 * ratio);
  const blue = Math.round(232 - 181 * ratio);
  return `rgb(${red}, ${green}, ${blue})`;
};

const xPositionForIndex = (index: number): number => index * (cell + gap);

export const HeatmapChart: React.FC<Props> = ({ dates, matrix, max }) => {
  const width = 48 * (cell + gap);
  const height = dates.length * (cell + gap);

  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>Variability Map</Text>
      <Text style={styles.title}>Daily Load Heatmap</Text>
      <Text style={styles.axisGuide}>X-axis: Time of day</Text>
      <Text style={styles.axisGuide}>Y-axis: Date</Text>
      <Text style={styles.axisGuide}>Color intensity: Usage (kWh per 30 min)</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          <View style={[styles.axisRow, { width: width + 24 }]}>
            {SLOT_LABEL_STOPS.map((slotIndex) => (
              <Text
                key={slotIndex}
                style={[
                  styles.axisText,
                  {
                    left: 12 + xPositionForIndex(slotIndex) - 14
                  }
                ]}
              >
                {formatSlotLabel(slotIndex)}
              </Text>
            ))}
          </View>
          <View style={styles.canvasWrap}>
            <Svg width={width} height={height}>
              {matrix.map((row, rowIndex) =>
                row.map((value, colIndex) => (
                  <Rect
                    key={`${rowIndex}-${colIndex}`}
                    x={colIndex * (cell + gap)}
                    y={rowIndex * (cell + gap)}
                    width={cell}
                    height={cell}
                    rx={3}
                    fill={colorForValue(value, max)}
                  />
                ))
              )}
            </Svg>
          </View>
        </View>
      </ScrollView>
      <View style={styles.legendRow}>
        <View style={styles.legendPill}>
          <Text style={styles.legendText}>Lighter color = lower usage</Text>
        </View>
        <View style={styles.legendPillDark}>
          <Text style={styles.legendTextDark}>Peak {max.toFixed(2)} kWh per 30 min</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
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
    marginBottom: 6,
    color: colors.textPrimary
  },
  axisGuide: {
    color: colors.textSecondary,
    fontSize: 12,
    marginBottom: 2
  },
  axisRow: {
    height: 18,
    marginBottom: 6,
    marginTop: 8,
    position: 'relative'
  },
  axisText: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    position: 'absolute'
  },
  canvasWrap: {
    backgroundColor: '#F2EEE7',
    borderRadius: radii.md,
    padding: 12
  },
  legendRow: {
    marginTop: 12,
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap'
  },
  legendPill: {
    borderRadius: radii.pill,
    backgroundColor: colors.warningSoft,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  legendPillDark: {
    borderRadius: radii.pill,
    backgroundColor: colors.cardStrong,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  legendText: {
    color: colors.brandDeep,
    fontSize: 12,
    fontWeight: '700'
  },
  legendTextDark: {
    color: '#FAF6EF',
    fontSize: 12,
    fontWeight: '700'
  }
});
