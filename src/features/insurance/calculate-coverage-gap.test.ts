import { describe, expect, it } from 'vitest';
import { calculateCoverageGap } from './calculate-coverage-gap';

const example = {
  monthlyExpensesWon: 2_000_000,
  gapMonths: 6,
  medicalExpensesWon: 5_000_000,
  availableFundsWon: 7_000_000,
};

describe('calculateCoverageGap', () => {
  it('공백 기간 전체 생활비에 의료비를 한 번만 더한다', () => {
    expect(calculateCoverageGap(example)).toEqual({
      livingExpensesWon: 12_000_000,
      totalExpensesWon: 17_000_000,
      shortfallWon: 10_000_000,
      surplusWon: 0,
    });
  });
  it('준비금이 총지출보다 많으면 초과분을 잉여로 표시한다', () => {
    expect(calculateCoverageGap({ ...example, availableFundsWon: 18_000_000 })).toMatchObject({
      shortfallWon: 0,
      surplusWon: 1_000_000,
    });
  });
  it('공백이 0개월이고 의료비도 없으면 준비금이 전부 남는다', () => {
    expect(calculateCoverageGap({ ...example, gapMonths: 0, medicalExpensesWon: 0 })).toMatchObject(
      { totalExpensesWon: 0, shortfallWon: 0, surplusWon: 7_000_000 },
    );
  });
  it.each([-1, 1.5, Infinity])('잘못된 공백 기간을 거부한다 (%s)', (gapMonths) => {
    expect(() => calculateCoverageGap({ ...example, gapMonths })).toThrow(RangeError);
  });
  it.each([-1, Number.MAX_SAFE_INTEGER])(
    '음수 비용과 총지출 범위 초과를 확인한다 (%s)',
    (medicalExpensesWon) => {
      expect(() => calculateCoverageGap({ ...example, medicalExpensesWon })).toThrow(RangeError);
    },
  );
});
