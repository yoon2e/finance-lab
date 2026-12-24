import { describe, expect, it, vi } from 'vitest';
import { evaluate, initialValues, integer, money, parseField, percent } from './fields';

const fields = {
  depositWon: money('월 저축액', 50, [0, 300, 1]),
  term: integer('기간', '년', 10, 1, 30),
  rate: percent('수익률', 4, -100, 100),
};
const defaults = initialValues(fields);

describe('계산 양식', () => {
  it('텍스트 기본값을 원, 연수, 퍼센트로 변환한다', () => {
    expect(evaluate(fields, defaults, (v) => v)).toMatchObject({
      status: 'ready',
      result: { depositWon: 500000, term: 10, rate: 4 },
    });
  });
  it('빠른 조절 범위 밖의 금액도 원 단위까지 입력할 수 있다', () => {
    expect(parseField(fields.depositWon, '1,000.0001').value).toBe(10000001);
  });
  it('음수와 소수점 둘째 자리까지의 비율을 읽는다', () => {
    expect(parseField(fields.rate, '−2.01').value).toBe(-2.01);
    expect(parseField(fields.rate, '-100').value).toBe(-100);
  });
  it.each(['', ' ', '1.', '1e3', '2.411', 'NaN', '100.01', 'Infinity'])(
    '비율 %s 입력 중에는 계산하지 않는다',
    (rate) => {
      const calculate = vi.fn();
      const result = evaluate(fields, { ...defaults, rate }, calculate);
      expect(result.status).toBe('invalid');
      expect(result).not.toHaveProperty('result');
      expect(calculate).not.toHaveBeenCalled();
    },
  );
  it.each(['1.1', '-1', '0', '31'])('기간 %s 를 거부한다', (value) => {
    expect(parseField(fields.term, value).value).toBeNull();
  });
  it('금액을 지운 상태와 0원 입력을 구분한다', () => {
    expect(parseField(fields.depositWon, '').value).toBeNull();
    expect(parseField(fields.depositWon, '0').value).toBe(0);
  });
  it('계산 범위 오류는 안내하고 다른 오류는 숨기지 않는다', () => {
    expect(
      evaluate(fields, defaults, () => {
        throw new RangeError('기간 오류');
      }),
    ).toMatchObject({ status: 'error', message: '기간 오류' });
    expect(() =>
      evaluate(fields, defaults, () => {
        throw new Error('코드 오류');
      }),
    ).toThrow('코드 오류');
  });
});
