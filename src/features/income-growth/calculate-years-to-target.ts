export type IncomeGrowthInput = {
  currentSalaryWon: number;
  targetSalaryWon: number;
  annualGrowthPercent: number;
};

export const CHART_YEAR_LIMIT = 100;

type TargetResult = {
  status: 'reached' | 'unreachable' | 'beyond';
  yearsToTarget: number | null;
  yearlySalaries: { year: number; valueWon: number }[];
};

export function calculateYearsToTarget({
  currentSalaryWon,
  targetSalaryWon,
  annualGrowthPercent,
}: IncomeGrowthInput): TargetResult {
  if (![currentSalaryWon, targetSalaryWon].every((v) => Number.isSafeInteger(v) && v >= 0)) {
    throw new RangeError('현재 연봉과 목표 연봉을 0원 이상으로 입력해 주세요.');
  }
  if (!Number.isFinite(annualGrowthPercent) || annualGrowthPercent < -100) {
    throw new RangeError('연간 상승률은 −100% 이상이어야 합니다.');
  }

  const yearlySalaries = [{ year: 0, valueWon: currentSalaryWon }];
  if (currentSalaryWon >= targetSalaryWon) {
    return { status: 'reached', yearsToTarget: 0, yearlySalaries };
  }
  if (currentSalaryWon === 0 || annualGrowthPercent <= 0) {
    return { status: 'unreachable', yearsToTarget: null, yearlySalaries };
  }

  // 목표액과 정확히 같아지는 해를 놓치지 않도록 입력한 십진 비율을 정수 분수로 비교한다.
  const [coefficient, exponent = '0'] = String(annualGrowthPercent).split('e');
  const [whole, fraction = ''] = coefficient.split('.');
  const places = fraction.length + 2 - Number(exponent);
  const decimals = Math.max(0, places);
  const scale = BigInt('1' + '0'.repeat(decimals));
  const factor = scale + BigInt(whole + fraction + '0'.repeat(Math.max(0, -places)));
  let salary = BigInt(currentSalaryWon);
  let target = BigInt(targetSalaryWon);
  for (let year = 1; year <= CHART_YEAR_LIMIT; year++) {
    salary *= factor;
    target *= scale;
    const valueWon = Number(`${salary}e-${decimals * year}`);
    if (!Number.isFinite(valueWon) || valueWon > Number.MAX_SAFE_INTEGER) {
      throw new RangeError('계산 범위를 초과했어요. 연봉이나 상승률을 낮춰 주세요.');
    }
    yearlySalaries.push({ year, valueWon });
    if (salary >= target) return { status: 'reached', yearsToTarget: year, yearlySalaries };
  }
  return { status: 'beyond', yearsToTarget: null, yearlySalaries };
}
