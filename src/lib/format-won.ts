const WON_PER_MANWON = 10_000;
const MANWON_PER_EOK = 10_000;
const numberFormatter = new Intl.NumberFormat('ko-KR');

export function formatWon(amountWon: number): string {
  if (!Number.isFinite(amountWon) || Math.abs(amountWon) > Number.MAX_SAFE_INTEGER) {
    return '표시 범위 초과';
  }

  // 음수도 같은 기준으로 반올림한 뒤 부호를 붙인다.
  const totalManwon = Math.round(Math.abs(amountWon) / WON_PER_MANWON);

  if (totalManwon === 0) {
    return '0원';
  }

  const sign = amountWon < 0 ? '-' : '';
  const eok = Math.floor(totalManwon / MANWON_PER_EOK);
  const manwon = totalManwon % MANWON_PER_EOK;

  if (eok === 0) {
    return `${sign}${numberFormatter.format(manwon)}만 원`;
  }

  const eokText = `${sign}${numberFormatter.format(eok)}억`;

  return manwon === 0 ? `${eokText} 원` : `${eokText} ${numberFormatter.format(manwon)}만 원`;
}
