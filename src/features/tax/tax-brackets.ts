export const TAX_YEAR = 2025;
export const TAX_SOURCE = 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7667&mi=2224';

// 국세청 종합소득세 기본세율, 2025년 귀속. 마지막 구간에는 상한이 없다.
export const taxBrackets = [
  { upperWon: 14_000_000, ratePercent: 6 },
  { upperWon: 50_000_000, ratePercent: 15 },
  { upperWon: 88_000_000, ratePercent: 24 },
  { upperWon: 150_000_000, ratePercent: 35 },
  { upperWon: 300_000_000, ratePercent: 38 },
  { upperWon: 500_000_000, ratePercent: 40 },
  { upperWon: 1_000_000_000, ratePercent: 42 },
  { upperWon: null, ratePercent: 45 },
] as const;
