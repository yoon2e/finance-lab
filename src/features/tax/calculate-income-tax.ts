import { TAX_YEAR, taxBrackets } from './tax-brackets';

type TaxInput = {
  taxYear: number;
  taxableIncomeWon: number;
  taxCreditWon: number;
};

export function calculateIncomeTax({ taxYear, taxableIncomeWon, taxCreditWon }: TaxInput) {
  if (taxYear !== TAX_YEAR) throw new RangeError(TAX_YEAR + '년 귀속 세율만 지원합니다.');
  if (![taxableIncomeWon, taxCreditWon].every((n) => Number.isSafeInteger(n) && n >= 0))
    throw new RangeError('과세표준과 공제액을 0원 이상으로 입력해 주세요.');

  // 교육용 산식은 0.01원 단위 정수로 합산한다. 실제 신고의 단수 처리는 적용하지 않는다.
  let lowerWon = 0;
  let hundredths = 0;
  const breakdown = taxBrackets.map(({ upperWon, ratePercent }) => {
    const appliedWon = Math.max(
      0,
      Math.min(upperWon ?? taxableIncomeWon, taxableIncomeWon) - lowerWon,
    );
    const units = appliedWon * ratePercent;
    hundredths += units;
    const row = { lowerWon, upperWon, ratePercent, appliedWon, taxWon: units / 100 };
    if (upperWon !== null) lowerWon = upperWon;
    return row;
  });
  if (!Number.isSafeInteger(hundredths))
    throw new RangeError('세액이 표시 범위를 넘었어요. 과세표준을 줄여 주세요.');
  const calculatedTaxWon = hundredths / 100;
  return {
    breakdown,
    bracketTaxesWon: breakdown.map((row) => row.taxWon),
    calculatedTaxWon,
    taxAfterCreditWon:
      taxCreditWon >= calculatedTaxWon ? 0 : (hundredths - taxCreditWon * 100) / 100,
    averageTaxPercent: taxableIncomeWon === 0 ? null : hundredths / taxableIncomeWon,
  };
}
