import { describe, expect, it } from 'vitest';
import { readAmount } from './read-amount';

describe('readAmount', () => {
  const range = { minManwon: 0, maxManwon: 100, stepManwon: 0.1 };
  it.each([
    ['0', 0],
    ['0.3', 3000],
    ['100', 1_000_000],
  ])('범위 안의 %s만 원을 변환한다', (value, amountWon) => {
    expect(readAmount(value, range)).toEqual({ amountWon });
  });
  it.each(['', '-1', '1,00', '100.1', '0.05', '900719925474.0992'])(
    '유효하지 않은 "%s"에 계산값을 반환하지 않는다',
    (value) => {
      expect(readAmount(value, range)).toEqual({ amountWon: null, error: expect.any(String) });
    },
  );
  it('시작 금액을 기준으로 간격을 확인한다', () => {
    const shifted = { minManwon: 1, maxManwon: 9, stepManwon: 2 };
    expect(readAmount('3', shifted).amountWon).toBe(30_000);
    expect(readAmount('4', shifted).amountWon).toBeNull();
  });
  it('슬라이더를 쓰지 않으면 1원 단위도 유지한다', () => {
    expect(readAmount('1,000.0001').amountWon).toBe(10_000_001);
  });
});
