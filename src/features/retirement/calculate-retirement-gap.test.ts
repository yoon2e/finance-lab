import { describe, expect, it } from 'vitest';
import { calculateRetirementGap } from './calculate-retirement-gap';

const example = {
  retirementAge: 65,
  endAge: 90,
  monthlyExpensesWon: 2_000_000,
  monthlyPensionWon: 1_000_000,
};

describe('calculateRetirementGap', () => {
  it('월 부족액만 은퇴 기간에 맞춰 누적한다', () => {
    expect(calculateRetirementGap(example)).toEqual({
      termYears: 25,
      monthlyShortfallWon: 1_000_000,
      monthlySurplusWon: 0,
      totalShortfallWon: 300_000_000,
    });
  });
  it('연금이 생활비보다 크면 잉여액을 분리한다', () => {
    expect(calculateRetirementGap({ ...example, monthlyPensionWon: 2_300_000 })).toMatchObject({
      monthlyShortfallWon: 0,
      monthlySurplusWon: 300_000,
      totalShortfallWon: 0,
    });
  });
  it('연금과 생활비가 같으면 부족액과 잉여액은 0원이다', () => {
    expect(calculateRetirementGap({ ...example, monthlyPensionWon: 2_000_000 })).toMatchObject({
      monthlyShortfallWon: 0,
      monthlySurplusWon: 0,
    });
  });
  it.each([64, 65, 70.5, 121])('종료 나이 %s세는 허용하지 않는다', (endAge) => {
    expect(() => calculateRetirementGap({ ...example, endAge })).toThrow(RangeError);
  });
  it.each([-1, 0.1, NaN, Number.MAX_SAFE_INTEGER])(
    '유효하지 않은 금액이나 누적 범위 초과를 거부한다 (%s)',
    (monthlyExpensesWon) => {
      expect(() => calculateRetirementGap({ ...example, monthlyExpensesWon })).toThrow(RangeError);
    },
  );
});
