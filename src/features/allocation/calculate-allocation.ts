export type AllocationInput = {
  monthlyBudgetWon: number;
  allocations: readonly { goalId: string; sharePercent: number }[];
};

const TOTAL_UNITS = 10_000;

export function calculateAllocation({ monthlyBudgetWon, allocations }: AllocationInput) {
  if (!Number.isSafeInteger(monthlyBudgetWon) || monthlyBudgetWon < 0) {
    throw new RangeError('월 저축액은 0원 이상의 정수로 입력해 주세요.');
  }
  const goals = new Set(allocations.map(({ goalId }) => goalId));
  if (!goals.size || goals.has('') || goals.size !== allocations.length) {
    throw new RangeError('서로 다른 저축 목적을 한 가지 이상 선택해 주세요.');
  }
  const units = allocations.map(({ sharePercent }) => {
    const value = Math.round(sharePercent * 100);
    if (value < 0 || value > TOTAL_UNITS || value / 100 !== sharePercent) {
      throw new RangeError('각 비중은 0~100% 사이에서 소수점 둘째 자리까지 입력해 주세요.');
    }
    return value;
  });

  const totalUnits = units.reduce((sum, value) => sum + value, 0);
  const totalPercent = totalUnits / 100;
  const remainingPercent = (TOTAL_UNITS - totalUnits) / 100;
  const allocatedAmountsWon: number[] = [];
  if (totalUnits !== TOTAL_UNITS) {
    return { totalPercent, remainingPercent, allocatedAmountsWon };
  }

  // 큰 예산도 정수 범위 안에서 계산하도록 비율을 곱하기 전에 몫과 나머지를 분리한다.
  const tail = monthlyBudgetWon % TOTAL_UNITS;
  const whole = (monthlyBudgetWon - tail) / TOTAL_UNITS;
  const remainders = units.map((unit, index) => {
    const fraction = tail * unit;
    allocatedAmountsWon.push(whole * unit + Math.floor(fraction / TOTAL_UNITS));
    return { index, remainder: fraction % TOTAL_UNITS };
  });

  // 1원 미만 잔여가 큰 순서대로 1원씩 더하고 동률이면 원래 순서를 유지한다.
  const spareWon = monthlyBudgetWon - allocatedAmountsWon.reduce((sum, won) => sum + won, 0);
  remainders.sort((a, b) => b.remainder - a.remainder || a.index - b.index);
  for (let i = 0; i < spareWon; i += 1) {
    allocatedAmountsWon[remainders[i].index] += 1;
  }

  return { totalPercent, remainingPercent, allocatedAmountsWon };
}
