'use client';
import { MetricCard } from '@/components/content/MetricCard';
import { SourceLink } from '@/components/content/SourceLink';
import { DataTable } from '@/components/ui/DataTable';
import { CalculatorForm } from '../shared/CalculatorForm';
import { Metrics, displayAmount } from '../shared/Result';
import { money } from '../shared/fields';
import { calculateIncomeTax } from './calculate-income-tax';
import { TAX_YEAR, TAX_SOURCE } from './tax-brackets';

const fields = {
  taxableIncomeWon: money(
    '과세표준',
    6000,
    [0, 15000, 100],
    '총급여에서 근로소득공제와 각종 소득공제 등을 반영한 과세표준을 입력하세요.',
  ),
  taxCreditWon: money('가정 세액공제액', 0, [0, 500, 10]),
};
const taxAmount = (value: number) =>
  value.toLocaleString('ko-KR', { maximumFractionDigits: 2 }) + '원';
const headline = (value: number) => (value % 10000 === 0 ? displayAmount(value) : taxAmount(value));

export function TaxCalculator() {
  return (
    <div className="min-w-0 space-y-3">
      <CalculatorForm
        fields={fields}
        calculate={(input) => calculateIncomeTax({ ...input, taxYear: TAX_YEAR })}
        title="소득세 누진세율 계산기"
        description={
          TAX_YEAR + '년 귀속 기본세율로 각 구간에 속하는 금액에만 해당 세율을 적용합니다.'
        }
        resultTitle="구간별 소득세 계산 과정"
        renderResults={(
          { breakdown, calculatedTaxWon, taxAfterCreditWon, averageTaxPercent },
          values,
        ) => (
          <>
            <Metrics>
              <MetricCard
                label="산출세액"
                value={headline(calculatedTaxWon)}
                className="[overflow-wrap:anywhere]"
              />
              <MetricCard
                label="가정 세액공제 후 금액"
                value={headline(taxAfterCreditWon)}
                variant="neutral"
                className="[overflow-wrap:anywhere]"
              />
            </Metrics>
            <p className="text-ink text-sm">
              과세표준 대비 산출세액 비율{' '}
              <strong className="text-primary">
                {averageTaxPercent === null
                  ? '해당 없음'
                  : averageTaxPercent.toLocaleString('ko-KR', { maximumFractionDigits: 2 }) + '%'}
              </strong>
            </p>
            <DataTable
              caption="과세표준 구간별 소득세 산출 과정"
              headers={['과세표준 구간', '적용 금액', '세율', '구간별 세액']}
              rows={breakdown.map(({ lowerWon, upperWon, appliedWon, ratePercent, taxWon }) => [
                (lowerWon ? displayAmount(lowerWon) + ' 초과 ' : '') +
                  (upperWon === null ? '' : displayAmount(upperWon) + ' 이하'),
                taxAmount(appliedWon),
                ratePercent + '%',
                taxAmount(taxWon),
              ])}
              footer={['합계', taxAmount(values.taxableIncomeWon), '', taxAmount(calculatedTaxWon)]}
            />
            <p className="type-caption text-muted">
              세액공제는 구간별 세액을 모두 더한 뒤 차감합니다. 공제액이 산출세액보다 크면 0원으로
              표시합니다.
            </p>
          </>
        )}
        note="누진세율 학습용 예시입니다. 지방소득세, 공제 요건과 한도, 기납부세액, 실제 신고 시의 단수 처리는 반영하지 않습니다. 실제 납부액과 환급액은 별도로 확인하세요."
      />
      <SourceLink
        href={TAX_SOURCE}
        title="국세청 · 종합소득세 세율"
        asOf={TAX_YEAR + '년 귀속'}
        note="기본세율 8개 구간"
      />
    </div>
  );
}
