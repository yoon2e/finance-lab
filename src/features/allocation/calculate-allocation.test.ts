import { describe, expect, it } from 'vitest';
import { calculateAllocation } from './calculate-allocation';

function distribute(monthlyBudgetWon: number, percentages: number[]) {
  return calculateAllocation({
    monthlyBudgetWon,
    allocations: percentages.map((sharePercent, i) => ({ goalId: String(i), sharePercent })),
  });
}

describe('calculateAllocation', () => {
  it('다섯 가지 목적별 배분 예시를 계산한다', () => {
    expect(distribute(1_000_000, [20, 20, 25, 20, 15])).toEqual({
      allocatedAmountsWon: [200_000, 200_000, 250_000, 200_000, 150_000],
      totalPercent: 100,
      remainingPercent: 0,
    });
  });
  it.each([
    [45, 5],
    [55, -5],
    [49.99, 0.01],
    [50.01, -0.01],
  ])('두 번째 비중이 %s일 때 잔여 또는 초과분만 알린다', (second, remainingPercent) => {
    expect(distribute(100, [50, second])).toMatchObject({
      remainingPercent,
      allocatedAmountsWon: [],
    });
  });
  it('0원일 때도 비중과 배분액을 구분한다', () => {
    expect(distribute(0, [70, 30])).toEqual({
      totalPercent: 100,
      remainingPercent: 0,
      allocatedAmountsWon: [0, 0],
    });
  });
  it('소수 잔여가 큰 항목에 먼저 배분하고 동률은 목록 순서로 처리한다', () => {
    expect(distribute(2, [33.33, 33.33, 33.34]).allocatedAmountsWon).toEqual([1, 0, 1]);
    expect(distribute(1, [50, 50]).allocatedAmountsWon).toEqual([1, 0]);
  });
  it('최대 안전 정수에서도 1원 단위 합계가 유지된다', () => {
    expect(distribute(Number.MAX_SAFE_INTEGER, [50, 50]).allocatedAmountsWon).toEqual([
      4_503_599_627_370_496, 4_503_599_627_370_495,
    ]);
  });
  it.each([-1, 100.01, 12.345, NaN])('잘못된 비중을 거부한다 (%s)', (share) => {
    expect(() => distribute(100, [share])).toThrow(RangeError);
  });
  it('같은 목적이 중복되면 거부한다', () => {
    const entry = { goalId: 'emergency', sharePercent: 50 };
    expect(() => calculateAllocation({ monthlyBudgetWon: 1, allocations: [entry, entry] })).toThrow(
      RangeError,
    );
  });
});
