export type SavingsInput = {
  initialBalanceWon: number;
  monthlySavingsWon: number;
  termYears: number;
  annualReturnPercent: number;
};

export function calculateSavings({
  initialBalanceWon,
  monthlySavingsWon,
  termYears,
  annualReturnPercent,
}: SavingsInput) {
  if (![initialBalanceWon, monthlySavingsWon].every((v) => Number.isSafeInteger(v) && v >= 0)) {
    throw new RangeError('현재 보유자금과 저축액을 0원 이상으로 입력해 주세요.');
  }
  if (!Number.isInteger(termYears) || termYears < 1 || termYears > 100) {
    throw new RangeError('저축 기간은 1년부터 100년까지 정수로 입력해 주세요.');
  }
  if (!Number.isFinite(annualReturnPercent) || annualReturnPercent < 0) {
    throw new RangeError('연 수익률을 0% 이상으로 입력해 주세요.');
  }

  const monthlyRate = annualReturnPercent / 100 / 12;
  const totalPrincipalWon = initialBalanceWon + monthlySavingsWon * termYears * 12;
  const yearlyBalances = [
    { year: 0, valueWon: initialBalanceWon, comparisonWon: initialBalanceWon },
  ];
  let futureValueWon = initialBalanceWon;
  for (let year = 1; year <= termYears; year++) {
    // 월말 납입이므로 기존 잔액에만 이자를 더한 뒤 이번 달 원금을 넣는다.
    for (let month = 0; month < 12; month++) {
      futureValueWon += futureValueWon * monthlyRate + monthlySavingsWon;
    }
    if (!Number.isFinite(futureValueWon) || futureValueWon > Number.MAX_SAFE_INTEGER) {
      throw new RangeError('계산 범위를 초과했어요. 저축액, 기간 또는 수익률을 줄여 주세요.');
    }
    yearlyBalances.push({
      year,
      valueWon: futureValueWon,
      comparisonWon: initialBalanceWon + monthlySavingsWon * year * 12,
    });
  }
  return {
    totalPrincipalWon,
    futureValueWon,
    interestWon: futureValueWon - totalPrincipalWon,
    yearlyBalances,
  };
}
