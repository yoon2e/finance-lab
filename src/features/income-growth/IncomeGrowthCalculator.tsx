'use client';
import { MetricCard } from '@/components/content/MetricCard';
import { CalculatorForm } from '../shared/CalculatorForm';
import { Metrics } from '../shared/Result';
import { money, percent } from '../shared/fields';
import { calculateYearsToTarget, CHART_YEAR_LIMIT } from './calculate-years-to-target';
import { SalaryChart } from './SalaryChart';

const fields = {
  currentSalaryWon: money('현재 세전 연봉', 3000),
  targetSalaryWon: money('목표 세전 연봉', 8000),
  firstPercent: percent('시나리오 A · 연간 상승률', 5, -100, 100, [-10, 30, 0.5]),
  secondPercent: percent('시나리오 B · 연간 상승률', 10, -100, 100, [-10, 30, 0.5]),
};
function calculate({
  currentSalaryWon,
  targetSalaryWon,
  firstPercent,
  secondPercent,
}: Record<keyof typeof fields, number>) {
  return [firstPercent, secondPercent].map((annualGrowthPercent, index) => {
    const result = calculateYearsToTarget({
      currentSalaryWon,
      targetSalaryWon,
      annualGrowthPercent,
    });
    const label = (index === 0 ? 'A' : 'B') + ' · 연 ' + annualGrowthPercent + '%';
    const duration =
      result.status === 'unreachable'
        ? '도달 불가'
        : result.status === 'beyond'
          ? CHART_YEAR_LIMIT + '년 초과'
          : result.yearsToTarget === 0
            ? '0년 · 이미 달성'
            : result.yearsToTarget + '년';
    return { label, duration, points: result.yearlySalaries, status: result.status };
  });
}

export function IncomeGrowthCalculator() {
  return (
    <CalculatorForm
      fields={fields}
      calculate={calculate}
      title="목표 연봉 도달 시나리오"
      description="연봉이 매년 같은 비율로 변한다면 언제 처음으로 목표에 도달할까요?"
      resultTitle="목표에 도달하는 데 걸리는 시간"
      renderResults={(series, { currentSalaryWon, targetSalaryWon }) => (
        <>
          <Metrics>
            {series.map(({ label, duration }, i) => (
              <MetricCard
                key={label}
                label={label}
                value={duration}
                variant={i ? 'primary' : 'neutral'}
              />
            ))}
          </Metrics>
          <p className="text-ink text-sm">
            {currentSalaryWon === 0
              ? '현재 연봉이 0원이어서 목표 배수를 계산할 수 없습니다.'
              : '목표 연봉은 현재 연봉의 약 ' +
                (targetSalaryWon / currentSalaryWon).toLocaleString('ko-KR', {
                  maximumSignificantDigits: 5,
                }) +
                '배입니다.'}
          </p>
          {series.some((line) => line.status === 'unreachable') && (
            <p className="type-caption text-muted">
              현재 연봉이 0원이거나 상승률이 0% 이하이면 더 높은 목표에 도달할 수 없습니다. 해당
              경로는 출발점만 표시합니다.
            </p>
          )}
          {series.some((line) => line.status === 'beyond') && (
            <p className="type-caption text-muted">
              상승률이 양수여도 {CHART_YEAR_LIMIT}년 안에 목표에 닿지 않을 수 있습니다. 이 경우
              그래프는 {CHART_YEAR_LIMIT}년까지 표시합니다.
            </p>
          )}
          <SalaryChart series={series} targetSalaryWon={targetSalaryWon} />
        </>
      )}
      note="8,000만 원은 비교를 위해 정한 예시 목표입니다. 실제 소득 상위 10%의 기준이나 개인의 연봉 인상 전망을 뜻하지 않습니다."
    />
  );
}
