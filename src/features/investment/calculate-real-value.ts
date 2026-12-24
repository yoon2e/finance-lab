export type InvestmentInput = {
  initialBalanceWon: number;
  annualReturnPercent: number;
  inflationPercent: number;
  termYears: number;
};

export function calculateRealValue({
  initialBalanceWon,
  annualReturnPercent,
  inflationPercent,
  termYears,
}: InvestmentInput) {
  if (!Number.isSafeInteger(initialBalanceWon) || initialBalanceWon < 0) {
    throw new RangeError('초기 투자 원금을 0원 이상으로 입력해 주세요.');
  }
  if (!Number.isInteger(termYears) || termYears < 1 || termYears > 100) {
    throw new RangeError('투자 기간은 1년부터 100년까지 정수로 입력해 주세요.');
  }
  if (!Number.isFinite(annualReturnPercent) || annualReturnPercent < -100) {
    throw new RangeError('수익률은 −100% 이상이어야 합니다.');
  }
  if (!Number.isFinite(inflationPercent) || inflationPercent <= -100) {
    throw new RangeError('물가상승률은 −100%보다 커야 합니다.');
  }

  const nominalFactor = (100 + annualReturnPercent) / 100;
  const realFactor = (100 + annualReturnPercent) / (100 + inflationPercent);
  const realReturnPercent =
    ((annualReturnPercent - inflationPercent) / (100 + inflationPercent)) * 100;
  if (!Number.isFinite(realReturnPercent))
    throw new RangeError('수익률과 물가상승률을 확인해 주세요.');
  const yearlyBalances = [
    { year: 0, valueWon: initialBalanceWon, comparisonWon: initialBalanceWon },
  ];
  let nominalValueWon = initialBalanceWon;
  let realValueWon = initialBalanceWon;
  for (let year = 1; year <= termYears; year++) {
    nominalValueWon *= nominalFactor;
    realValueWon *= realFactor;
    if (
      ![nominalValueWon, realValueWon].every(
        (v) => Number.isFinite(v) && v <= Number.MAX_SAFE_INTEGER,
      )
    ) {
      throw new RangeError('계산 범위를 초과했어요. 원금, 기간 또는 수익률을 조정해 주세요.');
    }
    yearlyBalances.push({ year, valueWon: nominalValueWon, comparisonWon: realValueWon });
  }
  return { nominalValueWon, realValueWon, realReturnPercent, yearlyBalances };
}
