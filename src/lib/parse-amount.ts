type ParseAmountResult =
  { status: 'ok'; amountWon: number } | { status: 'empty' | 'negative' | 'invalid' | 'outOfRange' };

const MANWON_PATTERN = /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,4})?$/;

export function parseAmount(amountText: string): ParseAmountResult {
  const value = amountText.trim();

  if (value === '') {
    return { status: 'empty' };
  }

  if (/^[-−]/.test(value)) {
    return { status: 'negative' };
  }

  if (!MANWON_PATTERN.test(value)) {
    return { status: 'invalid' };
  }

  // 만 원 단위의 소수 넷째 자리가 1원이므로 문자열로 자릿수를 맞춘다.
  const [whole, fraction = ''] = value.replace(/,/g, '').split('.');
  const amountWon = Number(whole + fraction.padEnd(4, '0'));

  if (!Number.isSafeInteger(amountWon)) {
    return { status: 'outOfRange' };
  }

  return { status: 'ok', amountWon };
}
