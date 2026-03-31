import { useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { calculateBill, loadInvoice, saveInvoice } from '../../services';
import { calculateComputedTotalYen, parseYenInput, toInvoiceFormValues, toInvoicePayload } from './billing';
import { DEFAULT_INVOICE_FORM_VALUES, InvoiceFieldKey, InvoiceFormValues } from './types';

type UseInvoiceEditorOptions = {
  month: string;
  onSaved: () => void;
};

type UseInvoiceEditorResult = {
  billedTotalYen: number;
  computedTotalYen: number;
  differenceYen: number;
  diffNow: number;
  fields: InvoiceFormValues;
  isMatch: boolean;
  isSaving: boolean;
  setFieldValue: (fieldKey: InvoiceFieldKey, value: string) => void;
  saveCurrentInvoice: () => Promise<void>;
};

const getErrorMessage = (error: unknown): string =>
  error instanceof Error ? error.message : 'An unexpected error occurred while saving.';

export function useInvoiceEditor({ month, onSaved }: UseInvoiceEditorOptions): UseInvoiceEditorResult {
  const [fields, setFields] = useState<InvoiceFormValues>(DEFAULT_INVOICE_FORM_VALUES);
  const [differenceYen, setDifferenceYen] = useState(0);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let isActive = true;

    const loadCurrentMonth = async () => {
      const [existingInvoice, billSummary] = await Promise.all([loadInvoice(month), calculateBill(month)]);

      if (!isActive) {
        return;
      }

      setFields(existingInvoice ? toInvoiceFormValues(existingInvoice) : DEFAULT_INVOICE_FORM_VALUES);
      setDifferenceYen(billSummary.diffYen);
    };

    loadCurrentMonth();

    return () => {
      isActive = false;
    };
  }, [month]);

  const computedTotalYen = useMemo(() => calculateComputedTotalYen(toInvoicePayload(month, fields)), [fields, month]);
  const billedTotalYen = parseYenInput(fields.billedTotalYen);
  const diffNow = computedTotalYen - billedTotalYen;
  const isMatch = diffNow === 0 && billedTotalYen > 0;

  const setFieldValue = (fieldKey: InvoiceFieldKey, value: string) => {
    setFields((currentFields) => ({
      ...currentFields,
      [fieldKey]: value
    }));
  };

  const saveCurrentInvoice = async () => {
    if (isSaving) {
      return;
    }

    try {
      setIsSaving(true);
      const nextInvoice = toInvoicePayload(month, fields);
      await saveInvoice(month, nextInvoice);
      const billSummary = await calculateBill(month);
      setDifferenceYen(billSummary.diffYen);
      onSaved();
      Alert.alert('Saved', 'Invoice details were saved.');
    } catch (error) {
      Alert.alert('Save Error', getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  return {
    billedTotalYen,
    computedTotalYen,
    differenceYen,
    diffNow,
    fields,
    isMatch,
    isSaving,
    setFieldValue,
    saveCurrentInvoice
  };
}
