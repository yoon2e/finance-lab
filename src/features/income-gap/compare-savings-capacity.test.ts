import { describe, expect, it } from 'vitest';
import { compareSavingsCapacity } from './compare-savings-capacity';

const example = {
  monthlyNetIncomeAWon: 2_300_000,
  monthlyNetIncomeBWon: 5_200_000,
  monthlyExpensesWon: 1_800_000,
  termYears: 5,
};

describe('compareSavingsCapacity', () => {
  it('월 실수령액에서 생활비를 뺀 뒤 누적한다', () => {
    expect(compareSavingsCapacity(example)).toEqual({
      monthlyBalanceAWon: 500_000,
      monthlyBalanceBWon: 3_400_000,
      cumulativeBalanceAWon: 30_000_000,
      cumulativeBalanceBWon: 204_000_000,
      cumulativeGapWon: 174_000_000,
    });
  });
  it('공통 지출이 늘어도 두 사람의 격차는 유지되고 적자는 음수가 된다', () => {
    expect(compareSavingsCapacity({ ...example, monthlyExpensesWon: 2_500_000 })).toMatchObject({
      monthlyBalanceAWon: -200_000,
      cumulativeBalanceAWon: -12_000_000,
      cumulativeGapWon: 174_000_000,
    });
  });
  it('두 사람 모두 적자여도 B에서 A를 빼는 방향이 유지된다', () => {
    expect(
      compareSavingsCapacity({
        ...example,
        monthlyNetIncomeBWon: 2_000_000,
        monthlyExpensesWon: 3_000_000,
      }).cumulativeGapWon,
    ).toBe(-18_000_000);
  });
  it.each([0, 21, 1.5])('잘못된 기간을 거부한다 (%s)', (termYears) => {
    expect(() => compareSavingsCapacity({ ...example, termYears })).toThrow(RangeError);
  });
  it('각 잔액이 안전한 정수여도 차이가 범위를 벗어날 수 있다', () => {
    expect(() =>
      compareSavingsCapacity({
        ...example,
        termYears: 1,
        monthlyNetIncomeAWon: 0,
        monthlyNetIncomeBWon: 1_000_000_000_000_000,
        monthlyExpensesWon: 500_000_000_000_000,
      }),
    ).toThrow(RangeError);
  });
});
