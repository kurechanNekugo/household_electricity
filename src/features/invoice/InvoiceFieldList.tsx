import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radii } from '../../theme';
import { INVOICE_FIELD_DEFINITIONS, InvoiceFieldKey, InvoiceFormValues } from './types';

type Props = {
  fields: InvoiceFormValues;
  onChangeField: (fieldKey: InvoiceFieldKey, value: string) => void;
};

export function InvoiceFieldList({ fields, onChangeField }: Props) {
  return (
    <>
      {INVOICE_FIELD_DEFINITIONS.map((field) => (
        <View style={styles.row} key={field.key}>
          <View style={styles.rowLabelWrap}>
            <Text style={styles.label}>{field.label}</Text>
          </View>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={fields[field.key]}
            onChangeText={(value) => onChangeField(field.key, value)}
            placeholder="0"
            placeholderTextColor={colors.textMuted}
          />
        </View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  rowLabelWrap: {
    width: 122
  },
  label: {
    color: colors.textPrimary,
    fontWeight: '700'
  },
  input: {
    flex: 1,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: radii.md,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#FFFCF7',
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700'
  }
});
