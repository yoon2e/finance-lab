import { describe, expect, it } from 'vitest';
import { parseAmount } from './parse-amount';

describe('parseAmount', () => {
  it.each([
    ['0', 0],
    ['50', 500_000],
    [' 1,000.5 ', 10_005_000],
    ['0.0001', 1],
    ['0.0003', 3],
    ['900719925474.0991', Number.MAX_SAFE_INTEGER],
  ])('"%s"를 %i원으로 변환한다', (text, amountWon) => {
    expect(parseAmount(text)).toEqual({ status: 'ok', amountWon });
  });

  it.each([
    ['', 'empty'],
    ['   ', 'empty'],
    ['-100', 'negative'],
    ['−100', 'negative'],
    ['1,00', 'invalid'],
    ['1.2.3', 'invalid'],
    ['0.00001', 'invalid'],
    ['1e5', 'invalid'],
    ['50만 원', 'invalid'],
    ['900719925474.0992', 'outOfRange'],
  ])('"%s"의 상태는 %s이다', (text, status) => {
    expect(parseAmount(text)).toEqual({ status });
  });
});
