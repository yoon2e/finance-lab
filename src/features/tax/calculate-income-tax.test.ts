import { describe, expect, it } from 'vitest';
import { calculateIncomeTax } from './calculate-income-tax';

const tax = (taxableIncomeWon: number, taxCreditWon = 0, taxYear = 2025) =>
  calculateIncomeTax({ taxableIncomeWon, taxCreditWon, taxYear });

describe('2025년 귀속 종합소득세 누진 계산', () => {
  it('과세표준 6천만 원에 세율을 구간별로 적용한 후 공제한다', () => {
    expect(tax(60_000_000, 1_000_000)).toMatchObject({
      bracketTaxesWon: [840000, 5400000, 2400000, 0, 0, 0, 0, 0],
      calculatedTaxWon: 8640000,
      taxAfterCreditWon: 7640000,
      averageTaxPercent: 14.4,
    });
  });
  it('과세표준 0원은 평균 비율을 정의하지 않는다', () => {
    expect(tax(0, 1_000_000)).toMatchObject({
      calculatedTaxWon: 0,
      taxAfterCreditWon: 0,
      averageTaxPercent: null,
    });
  });
  it('공제액이 산출세액을 넘으면 0원까지만 줄인다', () => {
    expect(tax(60_000_000, 9_000_000).taxAfterCreditWon).toBe(0);
  });
  it.each([
    [14_000_000, 840_000, 6, 15],
    [50_000_000, 6_240_000, 15, 24],
    [88_000_000, 15_360_000, 24, 35],
    [150_000_000, 37_060_000, 35, 38],
    [300_000_000, 94_060_000, 38, 40],
    [500_000_000, 174_060_000, 40, 42],
    [1_000_000_000, 384_060_000, 42, 45],
  ])('경계 %i원 양쪽에서 해당 구간의 세율만 적용한다', (limit, total, before, after) => {
    expect(tax(limit - 1).calculatedTaxWon).toBeCloseTo(total - before / 100, 4);
    expect(tax(limit).calculatedTaxWon).toBe(total);
    expect(tax(limit + 1).calculatedTaxWon).toBeCloseTo(total + after / 100, 4);
  });
  it('최고 구간의 초과분과 원 미만 금액을 보존한다', () => {
    expect(tax(1_100_000_001).calculatedTaxWon).toBe(429_060_000.45);
    expect(tax(17, 1).taxAfterCreditWon).toBe(0.02);
  });
  it('미지원 귀속연도에 다른 세율을 대신 적용하지 않는다', () => {
    expect(() => tax(60_000_000, 0, 2026)).toThrow(RangeError);
  });
  it.each([
    [-1, 0],
    [1, -1],
    [1.2, 0],
    [NaN, 0],
    [0, Infinity],
    [Number.MAX_SAFE_INTEGER, 0],
  ])('금액 범위를 확인한다 (%s, %s)', (income, credit) => {
    expect(() => tax(income, credit)).toThrow(RangeError);
  });
});
