import { describe, expect, it } from 'vitest';
import { calculateYearsToTarget } from './calculate-years-to-target';

const input = {
  currentSalaryWon: 30_000_000,
  targetSalaryWon: 80_000_000,
  annualGrowthPercent: 10,
};

describe('calculateYearsToTarget', () => {
  it.each([
    [5, 21],
    [10, 11],
  ])('연 %i%% 상승 시 최초 도달 연도는 %i년이다', (annualGrowthPercent, expected) => {
    const result = calculateYearsToTarget({ ...input, annualGrowthPercent });
    expect(result.status).toBe('reached');
    expect(result.yearsToTarget).toBe(expected);
    expect(result.yearlySalaries).toHaveLength(expected + 1);
    expect(result.yearlySalaries[expected - 1].valueWon).toBeLessThan(input.targetSalaryWon);
    expect(result.yearlySalaries[expected].valueWon).toBeGreaterThanOrEqual(input.targetSalaryWon);
  });

  it('단위가 작은 금액도 십진 상승률로 목표와 같아지는 첫 해를 선택한다', () => {
    const result = calculateYearsToTarget({
      currentSalaryWon: 10_000,
      targetSalaryWon: 10_005,
      annualGrowthPercent: 0.05,
    });
    expect(result.yearsToTarget).toBe(1);
    expect(result.yearlySalaries[1].valueWon).toBe(10_005);
  });

  it('목표에 이미 도달했다면 상승률 0%도 0년으로 처리한다', () => {
    const result = calculateYearsToTarget({
      ...input,
      currentSalaryWon: 80_000_000,
      annualGrowthPercent: 0,
    });
    expect(result.yearsToTarget).toBe(0);
    expect(result.status).toBe('reached');
  });

  it.each([{ currentSalaryWon: 0 }, { annualGrowthPercent: 0 }, { annualGrowthPercent: -5 }])(
    '목표에 도달하지 못하는 조건을 구분한다 %o',
    (change) => {
      const result = calculateYearsToTarget({ ...input, ...change });
      expect(result.status).toBe('unreachable');
      expect(result.yearsToTarget).toBeNull();
    },
  );

  it('도달 기간이 차트 범위를 벗어나면 100년까지 표시한다', () => {
    const result = calculateYearsToTarget({ ...input, annualGrowthPercent: 0.1 });
    expect(result.status).toBe('beyond');
    expect(result.yearsToTarget).toBeNull();
    expect(result.yearlySalaries).toHaveLength(101);
  });

  it.each([
    { currentSalaryWon: -1 },
    { annualGrowthPercent: Infinity },
    {
      currentSalaryWon: 8_000_000_000_000_000,
      targetSalaryWon: Number.MAX_SAFE_INTEGER,
      annualGrowthPercent: 20,
    },
  ])('유효하지 않은 수치와 범위 초과를 거부한다 %o', (change) => {
    expect(() => calculateYearsToTarget({ ...input, ...change })).toThrow(RangeError);
  });
});
