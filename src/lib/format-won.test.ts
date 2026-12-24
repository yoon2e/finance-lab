import { describe, expect, it } from 'vitest';
import { formatWon } from './format-won';

describe('formatWon', () => {
  it.each([
    [0, '0원'],
    [4_999, '0원'],
    [-4_999, '0원'],
    [5_000, '1만 원'],
    [-5_000, '-1만 원'],
    [73_620_000, '7,362만 원'],
    [99_994_999, '9,999만 원'],
    [99_995_000, '1억 원'],
    [300_000_000, '3억 원'],
    [204_000_000, '2억 400만 원'],
    [-174_000_000, '-1억 7,400만 원'],
  ])('%i원을 %s으로 표시한다', (amountWon, expected) => {
    expect(formatWon(amountWon)).toBe(expected);
  });

  it.each([NaN, Infinity, -Infinity, Number.MAX_SAFE_INTEGER + 1])(
    '%s은 표시 범위 초과로 안내한다',
    (amountWon) => {
      expect(formatWon(amountWon)).toBe('표시 범위 초과');
    },
  );
});
