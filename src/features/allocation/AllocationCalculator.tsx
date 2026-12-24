'use client';
import { DonutChart } from '@/components/charts/DonutChart';
import { ErrorCallout, InfoCallout } from '@/components/ui/Callout';
import { DataTable } from '@/components/ui/DataTable';
import { CalculatorForm } from '../shared/CalculatorForm';
import { won } from '../shared/Result';
import { money, percent } from '../shared/fields';
import { calculateAllocation } from './calculate-allocation';

const goals = ['emergency', 'short', 'medium', 'long', 'retirement'] as const;
const share = (label: string, initial: number) => percent(label, initial, 0, 100, [0, 100, 1]);
const fields = {
  monthlyBudgetWon: money('월 저축 가능액', 100, [0, 500, 5]),
  emergency: share('비상자금', 20),
  short: share('단기 목적자금', 20),
  medium: share('중기 목적자금', 25),
  long: share('장기 투자자금', 20),
  retirement: share('노후자금', 15),
};

function calculate(values: Record<keyof typeof fields, number>) {
  const { monthlyBudgetWon } = values;
  if (!Number.isSafeInteger(monthlyBudgetWon * 12))
    throw new RangeError('연간 배분액이 표시 범위를 넘었어요. 월 저축액을 줄여 주세요.');
  return calculateAllocation({
    monthlyBudgetWon,
    allocations: goals.map((goalId) => ({ goalId, sharePercent: values[goalId] })),
  });
}
export function AllocationCalculator() {
  return (
    <CalculatorForm
      fields={fields}
      calculate={calculate}
      title="목적별 저축 배분 실험"
      description="한 달 저축액을 다섯 가지 목표에 나눠 보세요. 비중은 소수점 둘째 자리까지 입력할 수 있습니다."
      resultTitle="목적별 월간·연간 배분액"
      renderResults={({ totalPercent, remainingPercent, allocatedAmountsWon }, values) => {
        if (remainingPercent !== 0)
          return (
            <ErrorCallout>
              현재 합계 {totalPercent}% · {remainingPercent > 0 ? '미배분' : '초과'}{' '}
              {Math.abs(remainingPercent)}%
              <p>비중의 합계를 100%로 맞추면 배분 금액을 계산합니다.</p>
            </ErrorCallout>
          );
        const items = goals.map((goal, i) => ({
          label: fields[goal].label,
          amountWon: allocatedAmountsWon[i],
        }));
        return (
          <>
            {values.monthlyBudgetWon >= 10_000 ? (
              <DonutChart title="월 저축액 구성" totalLabel="월 저축액" items={items} />
            ) : values.monthlyBudgetWon > 0 ? (
              <InfoCallout>
                월 저축액이 1만 원 미만이므로 표에서 원 단위 배분액을 확인하세요.
              </InfoCallout>
            ) : (
              <InfoCallout>
                배분 비중은 100%입니다. 월 저축액이 0원이므로 모든 배분액은 0원입니다.
              </InfoCallout>
            )}
            <DataTable
              caption="목표별 배분 비중과 금액"
              headers={['목표', '비중', '월간', '연간']}
              rows={items.map(({ label, amountWon }, index) => [
                label,
                values[goals[index]] + '%',
                won(amountWon),
                won(amountWon * 12),
              ])}
              footer={[
                '합계',
                '100%',
                won(values.monthlyBudgetWon),
                won(values.monthlyBudgetWon * 12),
              ]}
            />
          </>
        );
      }}
      note="초기 비중은 계산을 위한 예시입니다. 월 배분액에서 1원 미만의 나머지가 큰 항목부터 1원씩 더해 합계를 맞추며, 연간 금액은 같은 배분을 12개월 유지한 값입니다."
    />
  );
}
