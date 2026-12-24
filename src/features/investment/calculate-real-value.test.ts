import { describe, expect, it } from 'vitest';
import { calculateRealValue } from './calculate-real-value';

const input = {
  initialBalanceWon: 10_000_000,
  annualReturnPercent: 5,
  inflationPercent: 3,
  termYears: 10,
};

describe('calculateRealValue', () => {
  it('명목액과 소비자 구매력의 현재가치를 비교한다', () => {
    const result = calculateRealValue(input);
    expect(result.nominalValueWon).toBeCloseTo(16_288_946.26777, 3);
    expect(result.realValueWon).toBeCloseTo(12_120_505.79793, 3);
    expect(result.realReturnPercent).toBeCloseTo(1.94174757, 6);
    expect(result.yearlyBalances[0]).toEqual({
      year: 0,
      valueWon: input.initialBalanceWon,
      comparisonWon: input.initialBalanceWon,
    });
    expect(result.yearlyBalances[10]).toEqual({
      year: 10,
      valueWon: result.nominalValueWon,
      comparisonWon: result.realValueWon,
    });
  });

  it('수익률과 물가가 같으면 실질 원금이 유지된다', () => {
    const result = calculateRealValue({ ...input, inflationPercent: 5 });
    expect(result.realValueWon).toBe(input.initialBalanceWon);
    expect(result.realReturnPercent).toBe(0);
  });

  it('손실과 물가 상승이 함께 발생하면 실질 구매력이 더 낮다', () => {
    const result = calculateRealValue({ ...input, annualReturnPercent: -10, termYears: 1 });
    expect(result.nominalValueWon).toBe(9_000_000);
    expect(result.realValueWon).toBeLessThan(result.nominalValueWon);
  });

  it('전액 손실이면 평가액은 0원이다', () => {
    const result = calculateRealValue({ ...input, annualReturnPercent: -100 });
    expect(result.nominalValueWon).toBe(0);
    expect(result.realValueWon).toBe(0);
  });

  it.each([
    { termYears: 1.5 },
    { annualReturnPercent: -101 },
    { inflationPercent: -100 },
    { initialBalanceWon: -1 },
    { inflationPercent: NaN },
    { initialBalanceWon: Number.MAX_SAFE_INTEGER },
  ])('계산할 수 없는 조합을 거부한다 %o', (change) => {
    expect(() => calculateRealValue({ ...input, ...change })).toThrow(RangeError);
  });
});
