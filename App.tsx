import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppShell } from './src/app/AppShell';
import { APP_TABS, TabKey } from './src/app/tabs';
import { initDb } from './src/db';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { DailyTrendScreen } from './src/screens/DailyTrendScreen';
import { HeatmapScreen } from './src/screens/HeatmapScreen';
import { ImportScreen } from './src/screens/ImportScreen';
import { InvoiceScreen } from './src/screens/InvoiceScreen';
import { getLatestMonth } from './src/services';
import { colors, radii, shadows } from './src/theme';

export default function App() {
  return (
    <SafeAreaProvider>
      <MainApp />
    </SafeAreaProvider>
  );
}

function MainApp() {
  const [activeTab, setActiveTab] = useState<TabKey>('dashboard');
  const [selectedMonth, setSelectedMonth] = useState('2026-02');
  const [isReady, setIsReady] = useState(false);
  const [refreshToken, setRefreshToken] = useState(0);
  const safeAreaInsets = useSafeAreaInsets();

  useEffect(() => {
    const initializeApp = async () => {
      await initDb();
      const latestMonth = await getLatestMonth();
      setSelectedMonth(latestMonth);
      setIsReady(true);
    };

    initializeApp();
  }, []);

  const activeTabLabel = APP_TABS.find((tab) => tab.key === activeTab)?.label ?? 'Overview';

  const content = useMemo(() => {
    if (!isReady) {
      return (
        <View style={styles.loadingCard}>
          <Text style={styles.loadingEyebrow}>Preparing Dataset</Text>
          <Text style={styles.loadingTitle}>Loading local records</Text>
          <Text style={styles.loadingCopy}>Usage data and billing inputs are being prepared for analysis.</Text>
        </View>
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <DashboardScreen month={selectedMonth} key={`d-${selectedMonth}-${refreshToken}`} />;
      case 'daily':
        return <DailyTrendScreen month={selectedMonth} key={`day-${selectedMonth}-${refreshToken}`} />;
      case 'heatmap':
        return <HeatmapScreen month={selectedMonth} key={`heat-${selectedMonth}-${refreshToken}`} />;
      case 'invoice':
        return <InvoiceScreen month={selectedMonth} onSaved={() => setRefreshToken((value) => value + 1)} />;
      case 'import':
      default:
        return (
          <ImportScreen
            onImported={(importedMonth) => {
              if (importedMonth) {
                setSelectedMonth(importedMonth);
              }
              setRefreshToken((value) => value + 1);
            }}
          />
        );
    }
  }, [activeTab, isReady, refreshToken, selectedMonth]);

  return (
    <AppShell
      activeTab={activeTab}
      activeTabLabel={activeTabLabel}
      bottomInset={safeAreaInsets.bottom}
      content={content}
      onSelectMonth={setSelectedMonth}
      onSelectTab={setActiveTab}
      selectedMonth={selectedMonth}
    />
  );
}

const styles = StyleSheet.create({
  loadingCard: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: 22,
    borderWidth: 1,
    borderColor: 'rgba(38, 65, 95, 0.08)',
    ...shadows.soft
  },
  loadingEyebrow: {
    color: colors.textMuted,
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 4
  },
  loadingTitle: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 6
  },
  loadingCopy: {
    color: colors.textSecondary,
    lineHeight: 20
  }
});
