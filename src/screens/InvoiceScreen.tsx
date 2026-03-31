import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { ScreenHeader } from '../components/ScreenHeader';
import { InvoiceFieldList } from '../features/invoice/InvoiceFieldList';
import { useInvoiceEditor } from '../features/invoice/useInvoiceEditor';
import { colors, radii, shadows } from '../theme';

type Props = {
  month: string;
  onSaved: () => void;
};

export const InvoiceScreen: React.FC<Props> = ({ month, onSaved }) => {
  const {
    billedTotalYen,
    computedTotalYen,
    differenceYen,
    diffNow,
    fields,
    isMatch,
    isSaving,
    saveCurrentInvoice,
    setFieldValue
  } = useInvoiceEditor({ month, onSaved });

  return (
    <View>
      <ScreenHeader eyebrow="Billing Editor" title="Billing Breakdown" />

      <View style={styles.summaryHero}>
        <Text style={styles.summaryHeroLabel}>Calculated Total</Text>
        <Text style={styles.summaryHeroValue}>{computedTotalYen.toLocaleString()} yen</Text>
        <View style={styles.summaryMetaRow}>
          <View style={styles.summaryMetaBox}>
            <Text style={styles.summaryMetaLabel}>Billed Total</Text>
            <Text style={styles.summaryMetaValue}>{billedTotalYen.toLocaleString()} yen</Text>
          </View>
          <View style={styles.summaryMetaBox}>
            <Text style={styles.summaryMetaLabel}>Saved Difference</Text>
            <Text style={styles.summaryMetaValue}>{differenceYen.toLocaleString()} yen</Text>
          </View>
        </View>
        <Text style={[styles.matchBadge, isMatch ? styles.matchOk : styles.matchWarn]}>
          {isMatch ? 'Billing matches' : 'Difference detected'}
        </Text>
      </View>

      <View style={styles.card}>
        <InvoiceFieldList fields={fields} onChangeField={setFieldValue} />

        <Text style={styles.summaryLine}>Current difference: {diffNow.toLocaleString()} yen</Text>

        <Pressable
          style={({ pressed }) => [styles.button, pressed ? styles.buttonPressed : null, isSaving ? styles.buttonDisabled : null]}
          onPress={saveCurrentInvoice}
          disabled={isSaving}
          android_ripple={{ color: '#E4B66A' }}
        >
          {isSaving ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>Save Billing Breakdown</Text>}
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  summaryHero: {
    backgroundColor: colors.cardStrong,
    borderRadius: radii.lg,
    padding: 20,
    marginBottom: 12,
    ...shadows.card
  },
  summaryHeroLabel: {
    color: '#A7B8CB',
    fontSize: 12,
    letterSpacing: 1.1,
    textTransform: 'uppercase'
  },
  summaryHeroValue: {
    color: '#FAF6EF',
    fontSize: 38,
    fontWeight: '900',
    marginTop: 10,
    marginBottom: 16
  },
  summaryMetaRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap'
  },
  summaryMetaBox: {
    flex: 1,
    minWidth: 140,
    backgroundColor: 'rgba(250, 246, 239, 0.08)',
    borderRadius: radii.md,
    padding: 14
  },
  summaryMetaLabel: {
    color: '#A7B8CB',
    fontSize: 12,
    marginBottom: 6
  },
  summaryMetaValue: {
    color: '#FAF6EF',
    fontSize: 20,
    fontWeight: '800'
  },
  matchBadge: {
    alignSelf: 'flex-start',
    marginTop: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radii.pill,
    overflow: 'hidden',
    fontWeight: '800'
  },
  matchOk: {
    color: colors.success,
    backgroundColor: colors.successSoft
  },
  matchWarn: {
    color: colors.brandDeep,
    backgroundColor: colors.warningSoft
  },
  card: {
    backgroundColor: '#FCFAF5',
    borderRadius: radii.lg,
    padding: 18,
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(38, 65, 95, 0.08)',
    ...shadows.soft
  },
  summaryLine: {
    marginTop: 6,
    color: colors.textSecondary,
    fontWeight: '700'
  },
  button: {
    marginTop: 8,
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
