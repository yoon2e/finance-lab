export type SavingsCapacityInput = {
  monthlyNetIncomeAWon: number;
  monthlyNetIncomeBWon: number;
  monthlyExpensesWon: number;
  termYears: number;
};

export function compareSavingsCapacity({
  monthlyNetIncomeAWon,
  monthlyNetIncomeBWon,
  monthlyExpensesWon,
  termYears,
}: SavingsCapacityInput) {
  if (!Number.isInteger(termYears) || termYears < 1 || termYears > 20) {
    throw new RangeError('저축 기간은 1년부터 20년 사이의 정수로 입력해 주세요.');
  }
  const amounts = [monthlyNetIncomeAWon, monthlyNetIncomeBWon, monthlyExpensesWon];
  if (!amounts.every((won) => Number.isSafeInteger(won) && won >= 0)) {
    throw new RangeError('실수령액과 생활비는 0원 이상의 정수로 입력해 주세요.');
  }

  const termMonths = termYears * 12;
  const monthlyBalanceAWon = monthlyNetIncomeAWon - monthlyExpensesWon;
  const monthlyBalanceBWon = monthlyNetIncomeBWon - monthlyExpensesWon;
  const cumulativeBalanceAWon = monthlyBalanceAWon * termMonths;
  const cumulativeBalanceBWon = monthlyBalanceBWon * termMonths;
  const cumulativeGapWon = cumulativeBalanceBWon - cumulativeBalanceAWon;
  if (
    ![cumulativeBalanceAWon, cumulativeBalanceBWon, cumulativeGapWon].every(Number.isSafeInteger)
  ) {
    throw new RangeError('누적 잔액이 표시 범위를 넘었어요. 금액이나 기간을 줄여 주세요.');
  }
  return {
    monthlyBalanceAWon,
    monthlyBalanceBWon,
    cumulativeBalanceAWon,
    cumulativeBalanceBWon,
    cumulativeGapWon,
  };
}
