'use client';
import { StackedBar } from '@/components/charts/StackedBar';
import { MetricCard } from '@/components/content/MetricCard';
import { DataTable } from '@/components/ui/DataTable';
import { CalculatorForm } from '../shared/CalculatorForm';
import { Metrics, MoneyMetric, displayAmount } from '../shared/Result';
import { integer, money } from '../shared/fields';
import { calculateRetirementGap, type RetirementInput } from './calculate-retirement-gap';

const fields = {
  retirementAge: integer('은퇴 나이', '세', 65, 0, 120, [40, 80, 1]),
  endAge: integer('생활비를 준비할 나이', '세', 90, 0, 120, [60, 110, 1]),
  monthlyExpensesWon: money('필요한 월 생활비', 200, [0, 500, 5]),
  monthlyPensionWon: money('월 예상 연금과 기타 소득', 100, [0, 500, 5]),
};
function calculate(input: RetirementInput) {
  const result = calculateRetirementGap(input);
  const futureExpensesWon = input.monthlyExpensesWon * 1.02 ** result.termYears;
  if (futureExpensesWon > Number.MAX_SAFE_INTEGER)
    throw new RangeError('물가 비교 금액이 표시 범위를 넘었어요. 월 생활비나 기간을 줄여 주세요.');
  return { ...result, futureExpensesWon };
}

export function RetirementCalculator() {
  return (
    <CalculatorForm
      fields={fields}
      calculate={calculate}
      title="노후 생활비 부족액 계산기"
      description="은퇴 후 월 소득으로 생활비를 얼마나 충당할 수 있을까요?"
      resultTitle="은퇴 기간 동안의 생활비"
      renderResults={(result, { monthlyExpensesWon, monthlyPensionWon }) => (
        <>
          <Metrics>
            <MoneyMetric label="누적 부족액" amount={result.totalShortfallWon} />
            <MetricCard
              label="은퇴 후 생활 기간"
              value={result.termYears + '년'}
              variant="neutral"
            />
            <MoneyMetric
              label="월 부족액"
              amount={result.monthlyShortfallWon}
              variant={result.monthlyShortfallWon ? 'warning' : 'neutral'}
            />
            <MoneyMetric label="월 잉여액" amount={result.monthlySurplusWon} variant="neutral" />
          </Metrics>
          {monthlyExpensesWon > 0 && (
            <StackedBar
              title="매달 생활비를 충당하는 방법"
              items={[
                {
                  label: '연금 등으로 충당',
                  amountWon: Math.min(monthlyExpensesWon, monthlyPensionWon),
                },
                { label: '부족액', amountWon: result.monthlyShortfallWon },
              ]}
            />
          )}
          <section className="space-y-2">
            <h4 className="text-ink text-sm font-bold">물가가 매년 2%씩 오른다면?</h4>
            <DataTable
              caption="같은 구매력에 필요한 월 생활비"
              headers={['기준', '같은 구매력에 필요한 월 생활비']}
              rows={[
                ['현재', displayAmount(monthlyExpensesWon)],
                [result.termYears + '년 후', displayAmount(result.futureExpensesWon)],
              ]}
            />
            <p className="type-caption text-muted">
              물가 예시는 위의 누적 부족액 계산과 별개입니다.
            </p>
          </section>
        </>
      )}
      note="누적 부족액은 월 부족액에 은퇴 후 개월 수를 곱한 값입니다. 생활비와 연금이 그대로 유지된다고 가정하고 자산 운용 수익은 제외했습니다."
    />
  );
}
