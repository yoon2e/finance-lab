'use client';
import { StackedBar } from '@/components/charts/StackedBar';
import { InfoCallout } from '@/components/ui/Callout';
import { CalculatorForm } from '../shared/CalculatorForm';
import { Metrics, MoneyMetric } from '../shared/Result';
import { integer, money } from '../shared/fields';
import { calculateCoverageGap } from './calculate-coverage-gap';

const fields = {
  monthlyExpensesWon: money('월 생활비', 200, [0, 500, 5]),
  gapMonths: integer('소득 공백 기간', '개월', 6, 0, 120, [0, 24, 1]),
  medicalExpensesWon: money(
    '별도 의료비 총액',
    500,
    undefined,
    '월 생활비에 포함되지 않은 의료비만 입력하세요.',
  ),
  availableFundsWon: money(
    '보장금과 준비자금 합계',
    700,
    undefined,
    '예상 공적 지원금, 보험금, 비상자금 등을 한 번씩만 합산하세요.',
  ),
};

export function InsuranceCalculator() {
  return (
    <CalculatorForm
      fields={fields}
      calculate={calculateCoverageGap}
      title="소득 공백 위험 시뮬레이션"
      description="소득이 멈추고 의료비가 발생한다면 준비한 자금으로 얼마까지 감당할 수 있을까요?"
      resultTitle="지출과 준비자금 비교"
      renderResults={(result, { medicalExpensesWon, availableFundsWon }) => (
        <>
          <Metrics>
            <MoneyMetric label="예상 총지출" amount={result.totalExpensesWon} />
            <MoneyMetric label="준비자금 합계" amount={availableFundsWon} variant="neutral" />
            <MoneyMetric
              label="부족자금"
              amount={result.shortfallWon}
              variant={result.shortfallWon ? 'warning' : 'neutral'}
            />
            <MoneyMetric label="남는 자금" amount={result.surplusWon} variant="neutral" />
          </Metrics>
          {result.totalExpensesWon > 0 ? (
            <>
              <StackedBar
                title="예상 지출의 구성"
                items={[
                  { label: '생활비 합계', amountWon: result.livingExpensesWon },
                  { label: '별도 의료비', amountWon: medicalExpensesWon },
                ]}
              />
              <StackedBar
                title="지출을 충당하는 방법"
                items={[
                  {
                    label: '준비자금 사용액',
                    amountWon: Math.min(result.totalExpensesWon, availableFundsWon),
                  },
                  { label: '부족자금', amountWon: result.shortfallWon },
                ]}
              />
            </>
          ) : (
            <InfoCallout>예상 총지출이 0원이어서 지출 비중을 표시하지 않습니다.</InfoCallout>
          )}
        </>
      )}
      note="입력한 가정 금액으로 소득 공백에 따른 부담을 비교합니다. 실제 약관에 따른 보험금 산정이나 보험상품 추천은 제공하지 않습니다."
    />
  );
}
