'use client';
import { DataTable } from '@/components/ui/DataTable';
import { CalculatorForm } from '../shared/CalculatorForm';
import { Metrics, MoneyMetric, won } from '../shared/Result';
import { integer, money } from '../shared/fields';
import { BalanceBars } from './BalanceBars';
import { compareSavingsCapacity } from './compare-savings-capacity';

const fields = {
  monthlyNetIncomeAWon: money('A의 월 실수령액', 230, [0, 1000, 10]),
  monthlyNetIncomeBWon: money('B의 월 실수령액', 520, [0, 1000, 10]),
  monthlyExpensesWon: money('공통 월 생활비', 180, [0, 700, 10]),
  termYears: integer('비교 기간', '년', 5, 1, 20, [1, 20, 1]),
};

export function IncomeGapCalculator() {
  return (
    <CalculatorForm
      fields={fields}
      calculate={compareSavingsCapacity}
      title="두 사람의 저축 여력 비교"
      description="같은 생활비를 지출해도 매달 남는 금액은 얼마나 다를까요?"
      resultTitle="생활비를 뺀 뒤의 잔액"
      renderResults={(
        {
          monthlyBalanceAWon: a,
          monthlyBalanceBWon: b,
          cumulativeBalanceAWon: totalA,
          cumulativeBalanceBWon: totalB,
          cumulativeGapWon,
        },
        { termYears },
      ) => {
        const period = termYears + '년 누적';
        const row = (label: string, first: number, second: number) => [
          label,
          won(first),
          won(second),
          won(second - first),
        ];
        return (
          <>
            <Metrics>
              <MoneyMetric label="월 잔액 차이 · B − A" amount={b - a} variant="neutral" />
              <MoneyMetric label={period + ' 차이 · B − A'} amount={cumulativeGapWon} />
            </Metrics>
            <BalanceBars title="한 달 잔액" aWon={a} bWon={b} />
            <BalanceBars title={period + ' 잔액'} aWon={totalA} bWon={totalB} />
            <DataTable
              caption="기간별 잔액과 B에서 A를 뺀 차이"
              headers={['기간', 'A', 'B', 'B − A']}
              rows={[row('월간', a, b), row('연간', a * 12, b * 12), row(period, totalA, totalB)]}
            />
            <p className="text-muted-strong text-sm">
              {a < 0 || b < 0 ? '음수는 생활비가 소득을 넘어서 생긴 적자입니다. ' : ''}두 사람의
              생활비를 같은 금액만큼 바꾸면 각자의 잔액은 변해도 두 잔액의 차이는 같습니다.
            </p>
          </>
        );
      }}
      note="두 사람의 실수령액은 가상으로 정한 금액입니다. 각자의 소득과 지출이 매달 일정하다고 가정하고 이자나 투자 수익은 제외했습니다. 실제 소득집단의 행동을 나타내는 통계로 해석할 수 없습니다."
    />
  );
}
