'use client';
import { LineChart } from '@/components/charts/LineChart';
import { MetricCard } from '@/components/content/MetricCard';
import { CalculatorForm } from '../shared/CalculatorForm';
import { Metrics, MoneyMetric } from '../shared/Result';
import { integer, money, percent } from '../shared/fields';
import { calculateRealValue } from './calculate-real-value';

const fields = {
  initialBalanceWon: money('초기 투자 원금', 1000),
  termYears: integer('투자 기간', '년', 10, 1, 100, [1, 30, 1]),
  annualReturnPercent: percent('가정 연 수익률', 5, -100, 100, [-10, 20, 0.1]),
  inflationPercent: percent('가정 연 물가상승률', 3, -99.99, 100, [0, 10, 0.1]),
};

export function InvestmentCalculator() {
  return (
    <CalculatorForm
      fields={fields}
      calculate={calculateRealValue}
      title="명목수익과 실질수익 비교"
      description="미래의 투자 금액으로 지금과 같은 물건을 얼마나 살 수 있을까요?"
      resultTitle="미래 금액과 현재 구매력"
      renderResults={(result, values) => (
        <>
          <Metrics>
            <MoneyMetric
              label={values.termYears + '년 후 명목금액'}
              amount={result.nominalValueWon}
              variant="neutral"
            />
            <MoneyMetric label="현재 구매력으로 환산한 금액" amount={result.realValueWon} />
            <MetricCard
              label="연 실질수익률"
              value={
                result.realReturnPercent.toLocaleString('ko-KR', { maximumFractionDigits: 3 }) + '%'
              }
              variant={result.realReturnPercent < 0 ? 'warning' : 'neutral'}
            />
            <MoneyMetric
              label="원금 대비 실질 손익"
              amount={result.realValueWon - values.initialBalanceWon}
              variant={result.realValueWon < values.initialBalanceWon ? 'warning' : 'neutral'}
            />
          </Metrics>
          <p className="text-muted-strong text-sm">
            가정한 수익률을 매년 적용한 예시입니다. 실제 투자에는 손실 위험이 있습니다.
          </p>
          <LineChart
            title="연도별 구매력 변화"
            label="명목금액"
            comparisonLabel="실질가치"
            points={result.yearlyBalances}
          />
        </>
      )}
      note="명목금액을 같은 기간 누적된 물가상승 배율로 나누면 현재 기준 실질가치가 됩니다. 추가 납입, 세금, 수수료는 제외했습니다."
    />
  );
}
