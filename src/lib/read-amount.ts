import { parseAmount } from './parse-amount';

export type AmountRange = {
  minManwon: number;
  maxManwon: number;
  stepManwon: number;
};

type AmountResult = { amountWon: number; error?: never } | { amountWon: null; error: string };

const messages = {
  empty: '값을 입력해 주세요.',
  negative: '0 이상의 금액을 입력해 주세요.',
  invalid: '숫자와 올바른 천 단위 쉼표를 사용하고 소수점 아래는 4자리까지만 입력해 주세요.',
  outOfRange: '입력 범위를 초과했어요. 금액을 줄여 주세요.',
};

export function readAmount(text: string, range?: AmountRange): AmountResult {
  const parsed = parseAmount(text);
  if (parsed.status !== 'ok') {
    return { amountWon: null, error: messages[parsed.status] };
  }
  const { amountWon } = parsed;
  if (range) {
    const { minManwon, maxManwon, stepManwon } = range;
    // 슬라이더 설정만 원 단위로 맞춰 소수점 나머지 연산의 오차를 피한다.
    const minWon = Math.round(minManwon * 10_000);
    const maxWon = Math.round(maxManwon * 10_000);
    const stepWon = Math.round(stepManwon * 10_000);
    if (amountWon < minWon || amountWon > maxWon) {
      return {
        amountWon: null,
        error: `${minManwon}만 원 이상 ${maxManwon}만 원 이하로 입력해 주세요.`,
      };
    }
    if ((amountWon - minWon) % stepWon !== 0) {
      return {
        amountWon: null,
        error: `${minManwon}만 원부터 ${stepManwon}만 원 단위로 입력해 주세요.`,
      };
    }
  }
  return { amountWon };
}
