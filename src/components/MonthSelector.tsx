import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radii } from '../theme';

type Props = {
  month: string;
  onChangeMonth: (month: string) => void;
};

const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

export const isValidMonthValue = (value: string): boolean => MONTH_PATTERN.test(value);

export const MonthSelector: React.FC<Props> = ({ month, onChangeMonth }) => {
  const [draftMonth, setDraftMonth] = useState(month);

  useEffect(() => {
    setDraftMonth(month);
  }, [month]);

  const commitMonth = (candidate: string) => {
    const normalized = candidate.trim();
    if (isValidMonthValue(normalized)) {
      setDraftMonth(normalized);
      onChangeMonth(normalized);
      return;
    }

    setDraftMonth(month);
  };

  const shift = (delta: number) => {
    const baseMonth = isValidMonthValue(draftMonth) ? draftMonth : month;
    const [y, m] = baseMonth.split('-').map((v) => Number(v));
    const total = y * 12 + (m - 1) + delta;
    const nextY = Math.floor(total / 12);
    const nextM = (total % 12) + 1;
    onChangeMonth(`${nextY}-${String(nextM).padStart(2, '0')}`);
  };

  return (
    <View style={styles.wrap}>
      <Pressable
        onPress={() => shift(-1)}
        style={({ pressed }) => [styles.btn, pressed ? styles.btnPressed : null]}
        android_ripple={{ color: '#E4B66A' }}
      >
        <Text style={styles.btnArrow}>{'<'}</Text>
        <Text style={styles.btnText}>Prev</Text>
      </Pressable>

      <View style={styles.inputWrap}>
        <Text style={styles.inputLabel}>MONTH</Text>
        <TextInput
          value={draftMonth}
          onBlur={() => commitMonth(draftMonth)}
          onChangeText={setDraftMonth}
          onSubmitEditing={() => commitMonth(draftMonth)}
          style={styles.input}
          placeholder="YYYY-MM"
          placeholderTextColor={colors.textMuted}
          autoCorrect={false}
          autoCapitalize="none"
          keyboardType="numbers-and-punctuation"
          maxLength={7}
        />
      </View>

      <Pressable
        onPress={() => shift(1)}
        style={({ pressed }) => [styles.btn, pressed ? styles.btnPressed : null]}
        android_ripple={{ color: '#E4B66A' }}
      >
        <Text style={styles.btnText}>Next</Text>
        <Text style={styles.btnArrow}>{'>'}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 10
  },
  btn: {
    width: 72,
    borderRadius: radii.md,
    backgroundColor: colors.cardStrong,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },
  btnPressed: {
    opacity: 0.86
  },
  btnText: {
    color: '#FAF6EF',
    fontWeight: '800',
    fontSize: 13
  },
  btnArrow: {
    color: '#D7A24B',
    fontSize: 16,
    marginBottom: 2
  },
  inputWrap: {
    flex: 1,
    borderRadius: radii.md,
    backgroundColor: '#FFFCF7',
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 14,
    paddingVertical: 10
  },
  inputLabel: {
    color: colors.textMuted,
    fontSize: 10,
    letterSpacing: 1.1,
    marginBottom: 4
  },
  input: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    paddingVertical: 0
  }
});
