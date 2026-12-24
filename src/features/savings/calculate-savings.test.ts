import { describe, expect, it } from 'vitest';
import { calculateSavings } from './calculate-savings';

const input = {
  initialBalanceWon: 0,
  monthlySavingsWon: 500_000,
  termYears: 10,
  annualReturnPercent: 4,
};

describe('calculateSavings', () => {
  it('시안의 월말 적립식 예시를 계산하고 원금과 이자를 구분한다', () => {
    const result = calculateSavings(input);
    expect(result.totalPrincipalWon).toBe(60_000_000);
    expect(result.futureValueWon).toBeCloseTo(73_624_902.36274, 3);
    expect(result.interestWon).toBeCloseTo(13_624_902.36274, 3);
    expect(result.yearlyBalances).toHaveLength(11);
    expect(result.yearlyBalances[10]).toEqual({
      year: 10,
      valueWon: result.futureValueWon,
      comparisonWon: result.totalPrincipalWon,
    });
  });

  it('수익률 0%에서는 초기금부터 마지막 해까지 매년 원금과 평가액이 일치한다', () => {
    const result = calculateSavings({
      ...input,
      initialBalanceWon: 1_000_000,
      annualReturnPercent: 0,
    });
    expect(result.interestWon).toBe(0);
    for (const row of result.yearlyBalances) {
      expect(row.valueWon).toBe(1_000_000 + row.year * 6_000_000);
      expect(row.valueWon).toBe(row.comparisonWon);
    }
  });

  it('월 납입액이 0원이면 초기금에만 이자가 붙는다', () => {
    const result = calculateSavings({
      ...input,
      monthlySavingsWon: 0,
      initialBalanceWon: 1_000_000,
      annualReturnPercent: 12,
      termYears: 1,
    });
    expect(result.futureValueWon).toBeCloseTo(1_000_000 * 1.01 ** 12, 5);
  });

  it('0에 가까운 수익률에서도 납입 원금을 보존한다', () => {
    const result = calculateSavings({ ...input, annualReturnPercent: 1e-14 });
    expect(result.futureValueWon).toBeCloseTo(result.totalPrincipalWon, 3);
  });

  it.each([
    { termYears: 0 },
    { termYears: 1.5 },
    { initialBalanceWon: -1 },
    { monthlySavingsWon: 0.1 },
    { annualReturnPercent: NaN },
    { monthlySavingsWon: Number.MAX_SAFE_INTEGER },
  ])('잘못된 입력 또는 계산 범위 초과를 거부한다 %o', (change) => {
    expect(() => calculateSavings({ ...input, ...change })).toThrow(RangeError);
  });
});
