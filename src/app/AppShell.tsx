import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MonthSelector } from '../components/MonthSelector';
import { colors, radii, shadows } from '../theme';
import { APP_TABS, TabKey } from './tabs';

type Props = {
  activeTab: TabKey;
  activeTabLabel: string;
  bottomInset: number;
  content: React.ReactNode;
  onSelectMonth: (month: string) => void;
  onSelectTab: (tab: TabKey) => void;
  selectedMonth: string;
};

export function AppShell({
  activeTab,
  activeTabLabel,
  bottomInset,
  content,
  onSelectMonth,
  onSelectTab,
  selectedMonth
}: Props) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View pointerEvents="none" style={styles.backgroundTopOrb} />
      <View pointerEvents="none" style={styles.backgroundBottomOrb} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: Math.max(36, bottomInset + 22) }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <View style={styles.heroAccent} />
          <Text style={styles.heroEyebrow}>Energy Intelligence Board</Text>
          <Text style={styles.heroTitle}>Power Usage Viewer</Text>
          <Text style={styles.heroCopy}>
            Inspect monthly consumption, daily load shape, heatmap patterns, and billing inputs from one place.
          </Text>
          <View style={styles.heroMetaRow}>
            <View style={styles.heroPill}>
              <Text style={styles.heroPillLabel}>ACTIVE VIEW</Text>
              <Text style={styles.heroPillValue}>{activeTabLabel}</Text>
            </View>
            <View style={styles.heroPill}>
              <Text style={styles.heroPillLabel}>PERIOD</Text>
              <Text style={styles.heroPillValue}>{selectedMonth}</Text>
            </View>
          </View>
        </View>

        <View style={styles.headerCard}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.sectionEyebrow}>Reporting Month</Text>
              <Text style={styles.sectionTitle}>Select the month to inspect</Text>
            </View>
          </View>
          <MonthSelector month={selectedMonth} onChangeMonth={onSelectMonth} />
        </View>

        <View style={styles.tabRow}>
          {APP_TABS.map((tab) => (
            <Pressable
              key={tab.key}
              onPress={() => onSelectTab(tab.key)}
              android_ripple={{ color: '#D9AE62' }}
              style={({ pressed }) => [
                styles.tab,
                activeTab === tab.key ? styles.tabActive : null,
                pressed ? styles.tabPressed : null
              ]}
            >
              <Text style={[styles.tabLabel, activeTab === tab.key ? styles.tabLabelActive : null]}>{tab.label}</Text>
              <Text style={[styles.tabShort, activeTab === tab.key ? styles.tabShortActive : null]}>{tab.short}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.contentWrap}>{content}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.pageBottom
  },
  scroll: {
    flex: 1
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 10
  },
  backgroundTopOrb: {
    position: 'absolute',
    top: -120,
    right: -60,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#123053'
  },
  backgroundBottomOrb: {
    position: 'absolute',
    bottom: 60,
    left: -80,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#D9C8A3'
  },
  heroCard: {
    backgroundColor: colors.cardStrong,
    borderRadius: radii.lg,
    padding: 22,
    overflow: 'hidden',
    marginBottom: 14,
    ...shadows.card
  },
  heroAccent: {
    position: 'absolute',
    top: -30,
    right: -20,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#183252'
  },
  heroEyebrow: {
    color: '#C8D4E5',
    fontSize: 12,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    marginBottom: 8
  },
  heroTitle: {
    color: '#FAF6EF',
    fontSize: 31,
    fontWeight: '900',
    marginBottom: 10
  },
  heroCopy: {
    color: '#C7D2E1',
    fontSize: 14,
    lineHeight: 21,
    maxWidth: '88%',
    marginBottom: 18
  },
  heroMetaRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap'
  },
  heroPill: {
    minWidth: 118,
    borderRadius: radii.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: 'rgba(250, 246, 239, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(250, 246, 239, 0.14)'
  },
  heroPillLabel: {
    color: '#97A8BE',
    fontSize: 10,
    letterSpacing: 1.1,
    marginBottom: 4
  },
  heroPillValue: {
    color: '#FAF6EF',
    fontSize: 16,
    fontWeight: '800'
  },
  headerCard: {
    backgroundColor: 'rgba(247, 244, 238, 0.96)',
    borderRadius: radii.lg,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(38, 65, 95, 0.08)',
    marginBottom: 14,
    ...shadows.soft
  },
  headerRow: {
    marginBottom: 14
  },
  sectionEyebrow: {
    color: colors.textMuted,
    fontSize: 11,
    letterSpacing: 1.3,
    textTransform: 'uppercase',
    marginBottom: 4
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 21,
    fontWeight: '800'
  },
  tabRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16
  },
  tab: {
    minWidth: '31%',
    flexGrow: 1,
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: radii.md,
    backgroundColor: 'rgba(247, 244, 238, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(38, 65, 95, 0.08)',
    ...shadows.soft
  },
  tabActive: {
    backgroundColor: '#D7A24B',
    borderColor: '#D7A24B'
  },
  tabPressed: {
    opacity: 0.82
  },
  tabLabel: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 2
  },
  tabLabelActive: {
    color: '#FFF9EF'
  },
  tabShort: {
    color: colors.textSecondary,
    fontSize: 12
  },
  tabShortActive: {
    color: 'rgba(255, 249, 239, 0.8)'
  },
  contentWrap: {
    paddingBottom: 8
  }
});
