export type RetirementInput = {
  retirementAge: number;
  endAge: number;
  monthlyExpensesWon: number;
  monthlyPensionWon: number;
};

export function calculateRetirementGap({
  retirementAge,
  endAge,
  monthlyExpensesWon,
  monthlyPensionWon,
}: RetirementInput) {
  if (![retirementAge, endAge].every((age) => Number.isInteger(age) && age >= 0 && age <= 120)) {
    throw new RangeError('나이는 0세부터 120세 사이의 정수로 입력해 주세요.');
  }
  if (endAge <= retirementAge) {
    throw new RangeError('생활 종료 나이는 은퇴 나이보다 높게 입력해 주세요.');
  }
  if (
    ![monthlyExpensesWon, monthlyPensionWon].every((won) => Number.isSafeInteger(won) && won >= 0)
  ) {
    throw new RangeError('월 생활비와 연금은 0원 이상의 정수로 입력해 주세요.');
  }

  const termYears = endAge - retirementAge;
  const gapWon = monthlyExpensesWon - monthlyPensionWon;
  const monthlyShortfallWon = Math.max(0, gapWon);
  const monthlySurplusWon = Math.max(0, -gapWon);
  const totalShortfallWon = monthlyShortfallWon * 12 * termYears;
  if (!Number.isSafeInteger(totalShortfallWon)) {
    throw new RangeError('누적 부족액이 표시 범위를 넘었어요. 금액이나 기간을 줄여 주세요.');
  }
  return { termYears, monthlyShortfallWon, monthlySurplusWon, totalShortfallWon };
}
