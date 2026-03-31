import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { EmptyStateCard } from '../components/EmptyStateCard';
import { ScreenHeader } from '../components/ScreenHeader';
import { useDailyTrend } from '../features/charts/useDailyTrend';
import { colors, radii, shadows } from '../theme';

type Props = {
  month: string;
};

const width = Dimensions.get('window').width - 32;

export const DailyTrendScreen: React.FC<Props> = ({ month }) => {
  const { chartData, rows, stats } = useDailyTrend(month);

  return (
    <View>
      <ScreenHeader eyebrow="Daily Behaviour" title="Daily Trend" />

      {rows.length > 0 ? (
        <View style={styles.chartCard}>
          <Text style={styles.cardEyebrow}>Consumption Curve</Text>
          <Text style={styles.cardTitle}>Daily Usage Trend</Text>
          <LineChart
            data={{
              labels: chartData.labels,
              datasets: [{ data: chartData.values }]
            }}
            width={width - 36}
            height={268}
            yAxisLabel=""
            yAxisSuffix="kWh"
            fromZero
            withDots={false}
            withInnerLines={false}
            chartConfig={{
              backgroundGradientFrom: '#FCFAF5',
              backgroundGradientTo: '#FCFAF5',
              decimalPlaces: 1,
              color: (opacity = 1) => `rgba(200,138,43,${opacity})`,
              labelColor: (opacity = 1) => `rgba(90,107,132,${opacity})`,
              propsForBackgroundLines: {
                stroke: '#E6DDCE',
                strokeDasharray: ''
              },
              propsForLabels: {
                fontSize: 11
              },
              strokeWidth: 3
            }}
            bezier
            style={styles.chart}
          />
        </View>
      ) : (
        <EmptyStateCard body="Import a CSV or ZIP file to see day-by-day usage trends here." title="No data available" />
      )}

      {stats ? (
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Highest Usage Day</Text>
            <Text style={styles.statDate}>{stats.max.date}</Text>
            <Text style={styles.statValue}>{stats.max.totalKwh.toFixed(1)} kWh</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Lowest Usage Day</Text>
            <Text style={styles.statDate}>{stats.min.date}</Text>
            <Text style={styles.statValue}>{stats.min.totalKwh.toFixed(1)} kWh</Text>
          </View>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  chartCard: {
    backgroundColor: '#FCFAF5',
    borderRadius: radii.lg,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(38, 65, 95, 0.08)',
    ...shadows.soft
  },
  cardEyebrow: {
    color: colors.textMuted,
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 4
  },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 10
  },
  chart: {
    borderRadius: radii.md
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
    marginTop: 12
  },
  statCard: {
    flex: 1,
    minWidth: 150,
    backgroundColor: colors.cardStrong,
    borderRadius: radii.lg,
    padding: 18,
    ...shadows.card
  },
  statLabel: {
    color: '#A7B8CB',
    fontSize: 12,
    marginBottom: 10
  },
  statDate: {
    color: '#FAF6EF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4
  },
  statValue: {
    color: '#D7A24B',
    fontSize: 24,
    fontWeight: '900'
  }
});
