import { describe, expect, it } from 'vitest';
import { cn } from './cn';

describe('cn', () => {
  it('참인 조건의 클래스만 추가한다', () => {
    expect(cn('rounded-lg', { 'font-bold': true, hidden: false })).toBe('rounded-lg font-bold');
  });

  it('충돌하는 클래스는 마지막 값을 적용하고 다른 스타일은 유지한다', () => {
    expect(cn('px-4 py-2', 'px-8')).toBe('py-2 px-8');
  });

  it('클래스가 없으면 빈 문자열을 반환한다', () => {
    expect(cn(undefined, null, false)).toBe('');
  });
});
