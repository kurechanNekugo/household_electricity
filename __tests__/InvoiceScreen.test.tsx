import React from 'react';
import { describe, expect, jest, test } from '@jest/globals';
import { TextInput } from 'react-native';
import { act, create } from 'react-test-renderer';
import { InvoiceScreen } from '../src/screens/InvoiceScreen';
import * as services from '../src/services';

jest.mock('../src/services', () => ({
  calculateBill: jest.fn(),
  loadInvoice: jest.fn(),
  saveInvoice: jest.fn()
}));

const mockedLoadInvoice = jest.mocked(services.loadInvoice);
const mockedCalculateBill = jest.mocked(services.calculateBill);

const getInputValues = (root: { findAllByType: (type: unknown) => Array<{ props: Record<string, unknown> }> }) =>
  root.findAllByType(TextInput).map((input) => String(input.props.value ?? ''));

describe('InvoiceScreen', () => {
  test('switching to a month without invoice data resets the form to zeroes', async () => {
    mockedLoadInvoice.mockImplementation(async (month: string) => {
      if (month === '2026-02') {
        return {
          month,
          baseFeeYen: 1200,
          energyFeeYen: 3400,
          fuelAdjYen: -200,
          renewableSurchargeYen: 500,
          otherAdjustmentsYen: 100,
          billedTotalYen: 5000
        };
      }
      return null;
    });

    mockedCalculateBill.mockImplementation(async (month: string) => ({
      month,
      computedTotalYen: month === '2026-02' ? 5000 : 0,
      billedTotalYen: month === '2026-02' ? 5000 : 0,
      diffYen: 0,
      isMatched: month === '2026-02'
    }));

    let renderer: ReturnType<typeof create>;

    await act(async () => {
      renderer = create(<InvoiceScreen month="2026-02" onSaved={() => undefined} />);
    });

    expect(getInputValues(renderer!.root)).toEqual(['1200', '3400', '-200', '500', '100', '5000']);

    await act(async () => {
      renderer!.update(<InvoiceScreen month="2026-03" onSaved={() => undefined} />);
    });

    expect(getInputValues(renderer!.root)).toEqual(['0', '0', '0', '0', '0', '0']);
  });
});
