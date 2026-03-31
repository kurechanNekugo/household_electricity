import React from 'react';
import { describe, expect, jest, test } from '@jest/globals';
import { TextInput } from 'react-native';
import { act, create } from 'react-test-renderer';
import { MonthSelector, isValidMonthValue } from '../src/components/MonthSelector';

describe('MonthSelector', () => {
  test('accepts only YYYY-MM month values', () => {
    expect(isValidMonthValue('2026-03')).toBe(true);
    expect(isValidMonthValue('2026-13')).toBe(false);
    expect(isValidMonthValue('2026-3')).toBe(false);
    expect(isValidMonthValue('invalid')).toBe(false);
  });

  test('reverts invalid draft input on blur without notifying parent', async () => {
    const onChangeMonth = jest.fn();
    let renderer: ReturnType<typeof create>;

    await act(async () => {
      renderer = create(<MonthSelector month="2026-03" onChangeMonth={onChangeMonth} />);
    });

    const getInput = () => renderer!.root.findAllByType(TextInput)[0];
    await act(async () => {
      const props = getInput().props as {
        onChangeText: (value: string) => void;
      };
      props.onChangeText('invalid');
    });

    expect(getInput().props.value).toBe('invalid');

    await act(async () => {
      const props = getInput().props as {
        onBlur: () => void;
      };
      props.onBlur();
    });

    expect(onChangeMonth).not.toHaveBeenCalled();
    expect(getInput().props.value).toBe('2026-03');
  });
});
