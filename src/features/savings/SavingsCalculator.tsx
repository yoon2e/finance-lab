'use client';
import { LineChart } from '@/components/charts/LineChart';
import { CalculatorForm } from '../shared/CalculatorForm';
import { Metrics, MoneyMetric } from '../shared/Result';
import { integer, money, percent } from '../shared/fields';
import { calculateSavings } from './calculate-savings';

const fields = {
  initialBalanceWon: money('현재 보유자금', 0),
  monthlySavingsWon: money('월 저축액', 50, [0, 300, 1]),
  termYears: integer('저축 기간', '년', 10, 1, 100, [1, 30, 1]),
  annualReturnPercent: percent('가정 명목 연 수익률', 4, 0, 100, [0, 10, 0.1]),
};
export function SavingsCalculator() {
  return (
    <CalculatorForm
      fields={fields}
      calculate={calculateSavings}
      title="시드머니 축적 계산기"
      description="매달 같은 금액을 모으면 원금과 수익이 어떻게 달라질까요?"
      resultTitle="기간이 끝날 때 모이는 금액"
      renderResults={(result, { termYears, annualReturnPercent }) => (
        <>
          <Metrics>
            <MoneyMetric label={termYears + '년 후 예상 자산'} amount={result.futureValueWon} />
            <MoneyMetric label="예상 수익" amount={result.interestWon} variant="neutral" />
          </Metrics>
          <MoneyMetric
            label="누적 원금 · 현재 보유자금 포함"
            amount={result.totalPrincipalWon}
            variant="neutral"
          />
          <LineChart
            title="원금과 예상 자산의 변화"
            points={result.yearlyBalances}
            label="예상 자산"
            comparisonLabel="누적 원금"
            description={
              annualReturnPercent === 0
                ? '수익률이 0%이면 원금과 예상 자산의 선이 겹칩니다.'
                : '두 선 사이의 차이가 이 기간에 쌓인 수익입니다.'
            }
          />
        </>
      )}
      note="매달 기존 잔액에 연 수익률의 12분의 1을 적용하고 월말에 저축액을 더합니다. 수익률은 일정하다고 가정하며 세금과 수수료는 제외했습니다."
    />
  );
}
