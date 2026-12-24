import { readAmount } from '../../lib/read-amount';

type Slider = readonly [min: number, max: number, step: number];
type FieldBase = { label: string; initial: number; slider?: Slider };
export type Field = FieldBase &
  (
    | { kind: 'money'; helperText?: string }
    | { kind: 'integer' | 'percent'; unit: string; min: number; max: number }
  );

export const money = (
  label: string,
  initialManwon: number,
  slider?: Slider,
  helperText?: string,
): Field => ({ kind: 'money', label, initial: initialManwon, slider, helperText });

export const integer = (
  label: string,
  unit: string,
  initial: number,
  min: number,
  max: number,
  slider?: Slider,
): Field => ({ kind: 'integer', label, unit, initial, min, max, slider });

export const percent = (
  label: string,
  initial: number,
  min: number,
  max: number,
  slider?: Slider,
): Field => ({ kind: 'percent', label, unit: '%', initial, min, max, slider });

export type Fields<K extends string> = Record<K, Field>;
export function initialValues<K extends string>(fields: Fields<K>) {
  const values = {} as Record<K, string>;
  for (const key in fields) values[key] = String(fields[key].initial);
  return values;
}

type Parsed = { value: number; error?: never } | { value: null; error: string };

export function parseField(field: Field, raw: string): Parsed {
  if (field.kind === 'money') {
    const result = readAmount(raw);
    return result.amountWon === null
      ? { value: null, error: result.error }
      : { value: result.amountWon };
  }
  const text = raw.trim().replace(/^−/, '-');
  if (!text) return { value: null, error: '값을 입력해 주세요.' };
  if (field.kind === 'integer' ? !/^\d+$/.test(text) : !/^-?\d+(?:\.\d{1,2})?$/.test(text)) {
    return {
      value: null,
      error:
        field.kind === 'integer'
          ? '정수로 입력해 주세요.'
          : '숫자를 소수점 둘째 자리까지 입력해 주세요.',
    };
  }
  const value = Number(text);
  if (value < field.min || value > field.max) {
    return {
      value: null,
      error: field.min + field.unit + ' 이상 ' + field.max + field.unit + ' 이하로 입력해 주세요.',
    };
  }
  return { value: value === 0 ? 0 : value };
}

// 계산 결과는 상태에 따로 보관하지 않는다. 입력을 지운 순간부터 이전 결과를 숨긴다.
export function evaluate<K extends string, R>(
  fields: Fields<K>,
  raw: Record<K, string>,
  calculate: (values: Record<K, number>) => R,
) {
  const values = {} as Record<K, number>;
  const parsed = {} as Record<K, Parsed>;
  let valid = true;
  for (const key in fields) {
    const result = parseField(fields[key], raw[key]);
    parsed[key] = result;
    if (result.value === null) valid = false;
    else values[key] = result.value;
  }
  if (!valid) return { status: 'invalid' as const, parsed };
  try {
    return { status: 'ready' as const, parsed, values, result: calculate(values) };
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    return { status: 'error' as const, parsed, message: error.message };
  }
}
