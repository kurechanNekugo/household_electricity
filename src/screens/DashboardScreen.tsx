import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import { ScreenHeader } from '../components/ScreenHeader';
import { useDashboardSummary } from '../features/dashboard/useDashboardSummary';
import { colors, radii, shadows } from '../theme';

type Props = {
  month: string;
};

const width = Dimensions.get('window').width - 32;

export const DashboardScreen: React.FC<Props> = ({ month }) => {
  const { bill, billingStatusLabel, billingStatusTone, chartData, deltaLabel, previousMonthTotalKwh, totalMonthKwh } =
    useDashboardSummary(month);

  const billingBadgeStyle =
    billingStatusTone === 'ok' ? styles.badgeOk : billingStatusTone === 'warning' ? styles.badgeNg : styles.badgePending;

  return (
    <View style={styles.container}>
      <ScreenHeader eyebrow="Executive Summary" title="Monthly Dashboard" />

      <View style={styles.heroCard}>
        <Text style={styles.heroLabel}>Current Month Usage</Text>
        <Text style={styles.heroValue}>{totalMonthKwh.toFixed(1)}</Text>
        <Text style={styles.heroUnit}>kWh</Text>
        <View style={styles.heroStatRow}>
          <View style={styles.heroStatBox}>
            <Text style={styles.heroStatLabel}>Vs Previous Month</Text>
            <Text style={styles.heroStatValue}>{deltaLabel}</Text>
          </View>
          <View style={styles.heroStatBox}>
            <Text style={styles.heroStatLabel}>Previous Month Usage</Text>
            <Text style={styles.heroStatValueSmall}>{previousMonthTotalKwh.toFixed(1)} kWh</Text>
          </View>
        </View>
      </View>

      <View style={styles.statusCard}>
        <View style={styles.statusHeader}>
          <View>
            <Text style={styles.cardEyebrow}>Billing Match</Text>
            <Text style={styles.cardTitle}>Billing Reconciliation</Text>
          </View>
          <Text style={[styles.badge, billingBadgeStyle]}>{billingStatusLabel}</Text>
        </View>
        {bill ? (
          <>
            <View style={styles.statusMetricRow}>
              <View style={styles.statusMetricBox}>
                <Text style={styles.metricLabel}>Billed Total</Text>
                <Text style={styles.metricValue}>{bill.billedTotalYen.toLocaleString()} yen</Text>
              </View>
              <View style={styles.statusMetricBox}>
                <Text style={styles.metricLabel}>Calculated Total</Text>
                <Text style={styles.metricValue}>{bill.computedTotalYen.toLocaleString()} yen</Text>
              </View>
            </View>
            <Text style={styles.statusCopy}>Difference: {bill.diffYen.toLocaleString()} yen</Text>
          </>
        ) : (
          <Text style={styles.statusCopy}>No billing details have been saved for this month yet.</Text>
        )}
      </View>

      <View style={styles.chartCard}>
        <Text style={styles.cardEyebrow}>Month Comparison</Text>
        <Text style={styles.cardTitle}>Usage Compared With Previous Month</Text>
        <BarChart
          data={{
            labels: chartData.labels,
            datasets: [{ data: chartData.values }]
          }}
          width={width - 36}
          height={220}
          yAxisLabel=""
          yAxisSuffix="kWh"
          fromZero
          showValuesOnTopOfBars
          chartConfig={{
            backgroundGradientFrom: '#FCFAF5',
            backgroundGradientTo: '#FCFAF5',
            decimalPlaces: 1,
            color: (opacity = 1) => `rgba(38,65,95,${opacity})`,
            labelColor: (opacity = 1) => `rgba(90,107,132,${opacity})`,
            fillShadowGradient: '#D7A24B',
            fillShadowGradientOpacity: 1,
            barPercentage: 0.62
          }}
          style={styles.chart}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: 24
  },
  heroCard: {
    backgroundColor: colors.cardStrong,
    borderRadius: radii.lg,
    padding: 22,
    marginBottom: 12,
    ...shadows.card
  },
  heroLabel: {
    color: '#A7B8CB',
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: 'uppercase'
  },
  heroValue: {
    color: '#FAF6EF',
    fontSize: 50,
    fontWeight: '900',
    marginTop: 12
  },
  heroUnit: {
    color: '#D7A24B',
    fontSize: 16,
    fontWeight: '700',
    marginTop: -4
  },
  heroStatRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
    flexWrap: 'wrap'
  },
  heroStatBox: {
    flex: 1,
    minWidth: 130,
    borderRadius: radii.md,
    padding: 14,
    backgroundColor: 'rgba(250, 246, 239, 0.08)'
  },
  heroStatLabel: {
    color: '#A7B8CB',
    fontSize: 11,
    marginBottom: 4
  },
  heroStatValue: {
    color: '#FAF6EF',
    fontSize: 24,
    fontWeight: '800'
  },
  heroStatValueSmall: {
    color: '#FAF6EF',
    fontSize: 18,
    fontWeight: '800'
  },
  statusCard: {
    backgroundColor: '#FCFAF5',
    borderRadius: radii.lg,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(38, 65, 95, 0.08)',
    ...shadows.soft
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14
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
    fontWeight: '800'
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radii.pill,
    fontWeight: '800',
    overflow: 'hidden'
  },
  badgeOk: {
    color: colors.success,
    backgroundColor: colors.successSoft
  },
  badgeNg: {
    color: colors.danger,
    backgroundColor: colors.dangerSoft
  },
  badgePending: {
    color: colors.brandDeep,
    backgroundColor: colors.warningSoft
  },
  statusMetricRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap'
  },
  statusMetricBox: {
    flex: 1,
    minWidth: 140,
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
    fontSize: 24,
    fontWeight: '800'
  },
  statusCopy: {
    marginTop: 12,
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: '700'
  },
  chartCard: {
    backgroundColor: '#FCFAF5',
    borderRadius: radii.lg,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(38, 65, 95, 0.08)',
    ...shadows.soft
  },
  chart: {
    marginTop: 8,
    borderRadius: radii.md
  }
});
