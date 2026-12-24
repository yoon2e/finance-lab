import { ChartCard } from '@/components/charts/ChartCard';
import { DataTable } from '@/components/ui/DataTable';

type SalaryChartProps = {
  series: readonly {
    label: string;
    points: readonly { year: number; valueWon: number }[];
  }[];
  targetSalaryWon: number;
};

const won = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 0 });
const tickLabel = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 });

export function SalaryChart({ series, targetSalaryWon }: SalaryChartProps) {
  const points = series.flatMap((line) => line.points);
  const years = [...new Set(points.map((p) => p.year))].sort((a, b) => a - b);
  const end = years[years.length - 1] ?? 0;
  const peak = points.reduce((high, p) => Math.max(high, p.valueWon), targetSalaryWon);
  const unit = peak >= 10_000 ? 10_000 : 1;
  const step = Math.max(1, Math.ceil(peak / (3 * unit))) * unit;
  const ticks = [step * 3, step * 2, step, 0];
  const x = (year: number) => (end ? (year / end) * 100 : 50);
  const y = (valueWon: number) => (1 - valueWon / ticks[0]) * 100;
  const lines = series.map((line, i) => ({
    ...line,
    color: i === 0 ? 'var(--color-chart-blue)' : 'var(--color-chart-green)',
    values: new Map(line.points.map((p) => [p.year, p.valueWon])),
  }));
  const yearTicks = end >= 4 ? [0, Math.floor(end / 2), end] : years;

  return (
    <ChartCard
      title="연봉 변화 경로"
      description="목표를 처음 달성한 뒤에는 해당 경로를 더 그리지 않습니다."
    >
      <ul className="type-caption flex flex-wrap gap-x-4 gap-y-2">
        {lines.map(({ label, color }, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="w-5 border-t-[3px]"
              style={{ borderColor: color, borderTopStyle: i ? 'dashed' : 'solid' }}
            />
            {label}
          </li>
        ))}
        <li className="text-warning flex items-center gap-1.5">
          <span aria-hidden="true" className="border-chart-gold w-5 border-t-2 border-dotted" />
          목표 {won.format(targetSalaryWon)}원
        </li>
      </ul>
      <div aria-hidden="true" className="text-muted mt-3 text-[11px] tabular-nums">
        <p>단위 {unit === 1 ? '원' : '만 원'}</p>
        <div className="mt-4 grid grid-cols-[minmax(0,auto)_minmax(50%,1fr)] gap-x-3">
          <div className="flex flex-col justify-between text-right leading-none">
            {ticks.map((tick) => (
              <span key={tick}>{tickLabel.format(tick / unit)}</span>
            ))}
          </div>
          <div className="relative my-1.5 h-44">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full overflow-visible"
            >
              {ticks.map((tick) => (
                <line
                  key={tick}
                  x1="0"
                  x2="100"
                  y1={y(tick)}
                  y2={y(tick)}
                  stroke="var(--color-border)"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              <line
                x1="0"
                x2="100"
                y1={y(targetSalaryWon)}
                y2={y(targetSalaryWon)}
                stroke="var(--color-chart-gold)"
                strokeWidth="2"
                strokeDasharray="3 4"
                vectorEffect="non-scaling-stroke"
              />
              {lines.map(
                (line, i) =>
                  line.points.length > 1 && (
                    <polyline
                      key={i}
                      fill="none"
                      stroke={line.color}
                      strokeWidth={i ? 2.5 : 3}
                      strokeDasharray={i ? '7 4' : undefined}
                      vectorEffect="non-scaling-stroke"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={line.points.map((p) => `${x(p.year)},${y(p.valueWon)}`).join(' ')}
                    />
                  ),
              )}
            </svg>
            {lines.map(({ points, color }, i) => {
              const last = points[points.length - 1];
              return (
                last && (
                  <span
                    key={i}
                    className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{
                      left: x(last.year) + '%',
                      top: y(last.valueWon) + '%',
                      backgroundColor: color,
                      width: i ? 6 : 11,
                      height: i ? 6 : 11,
                    }}
                  />
                )
              );
            })}
            {yearTicks.map((year) => (
              <span
                key={year}
                className="absolute top-full mt-2 whitespace-nowrap"
                style={{ left: x(year) + '%', transform: `translateX(-${x(year)}%)` }}
              >
                {year}년
              </span>
            ))}
          </div>
        </div>
      </div>
      <details className="mt-8 text-sm">
        <summary className="text-primary cursor-pointer font-semibold">연도별 연봉 표 보기</summary>
        <DataTable
          className="mt-2 max-h-64"
          caption="연도별 가정 연봉"
          headers={['연도', ...lines.map((line) => line.label)]}
          rows={years.map((year) => [
            year + '년',
            ...lines.map((line) => {
              const amount = line.values.get(year);
              return amount === undefined ? '—' : won.format(amount) + '원';
            }),
          ])}
        />
        <p className="type-caption text-muted mt-2">
          — 표시는 해당 시나리오의 계산이 끝난 구간입니다.
        </p>
      </details>
    </ChartCard>
  );
}
