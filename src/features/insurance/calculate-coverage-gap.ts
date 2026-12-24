export type CoverageInput = {
  monthlyExpensesWon: number;
  gapMonths: number;
  medicalExpensesWon: number;
  availableFundsWon: number;
};

export function calculateCoverageGap({
  monthlyExpensesWon,
  gapMonths,
  medicalExpensesWon,
  availableFundsWon,
}: CoverageInput) {
  if (!Number.isSafeInteger(gapMonths) || gapMonths < 0) {
    throw new RangeError('소득 공백 기간은 0개월 이상의 정수로 입력해 주세요.');
  }
  const amounts = [monthlyExpensesWon, medicalExpensesWon, availableFundsWon];
  if (!amounts.every((won) => Number.isSafeInteger(won) && won >= 0)) {
    throw new RangeError('비용과 준비자금은 0원 이상의 정수로 입력해 주세요.');
  }

  const livingExpensesWon = monthlyExpensesWon * gapMonths;
  const totalExpensesWon = livingExpensesWon + medicalExpensesWon;
  if (!Number.isSafeInteger(totalExpensesWon)) {
    throw new RangeError('총지출이 표시 범위를 넘었어요. 금액이나 기간을 줄여 주세요.');
  }
  const gapWon = totalExpensesWon - availableFundsWon;
  return {
    livingExpensesWon,
    totalExpensesWon,
    shortfallWon: Math.max(0, gapWon),
    surplusWon: Math.max(0, -gapWon),
  };
}
