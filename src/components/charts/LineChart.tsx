import { DataTable } from '@/components/ui/DataTable';
import { ChartCard, type ChartCardProps } from './ChartCard';

interface LineChartProps extends Omit<ChartCardProps, 'children'> {
  label: string;
  comparisonLabel?: string;
  points: readonly { year: number; valueWon: number; comparisonWon?: number }[];
}

const won = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 0 });
const manwon = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 });

export function LineChart({ points, label, comparisonLabel, ...card }: LineChartProps) {
  const series = [
    { label, values: points.map((p) => p.valueWon), color: 'var(--color-chart-green)' },
    ...(comparisonLabel
      ? [
          {
            label: comparisonLabel,
            values: points.map((p) => p.comparisonWon ?? NaN),
            color: 'var(--color-chart-blue)',
          },
        ]
      : []),
  ];
  const amounts = series.flatMap((s) => s.values);
  const invalid =
    amounts.some((v) => !Number.isFinite(v) || Math.abs(v) > Number.MAX_SAFE_INTEGER) ||
    points.some(({ year }, i) => !Number.isFinite(year) || (i > 0 && year <= points[i - 1].year));
  if (!points.length || invalid) {
    return (
      <ChartCard {...card}>
        <p role="status" className="text-muted text-sm">
          {invalid ? '연도 순서와 금액 범위를 확인해 주세요.' : '표시할 데이터가 없습니다.'}
        </p>
      </ChartCard>
    );
  }

  const first = points[0].year;
  const last = points[points.length - 1].year;
  const min = amounts.reduce((a, b) => Math.min(a, b), 0);
  const max = amounts.reduce((a, b) => Math.max(a, b), 0);
  const upper = max === min ? 10_000 : max;
  const x = (index: number) =>
    last === first ? 50 : ((points[index].year - first) / (last - first)) * 100;
  const y = (value: number) => ((upper - value) / (upper - min)) * 100;
  const axisManwon = upper - min >= 10_000;
  const ticks = [upper, (upper + min) / 2, min];
  return (
    <ChartCard {...card}>
      <ul className="type-caption text-muted flex flex-wrap items-center gap-x-5 gap-y-1">
        {series.map((s, i) => (
          <li key={s.label} className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="w-5 border-t-2"
              style={{ borderColor: s.color, borderStyle: i ? 'dashed' : 'solid' }}
            />
            {s.label}
          </li>
        ))}
        <li className="ml-auto">단위 {axisManwon ? '만 원' : '원'}</li>
      </ul>
      <div
        aria-hidden="true"
        className="text-muted mt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2 text-[11px] tabular-nums"
      >
        <div className="flex flex-col justify-between text-right">
          {ticks.map((tick, i) => (
            <span key={i} className="leading-none">
              {manwon.format(axisManwon ? tick / 10_000 : tick)}
            </span>
          ))}
        </div>
        <svg
          className="my-1.5 h-40 w-full overflow-visible"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {ticks.map((tick, i) => (
            <line
              key={i}
              x1="0"
              x2="100"
              y1={y(tick)}
              y2={y(tick)}
              vectorEffect="non-scaling-stroke"
              stroke="var(--color-border)"
            />
          ))}
          {min < 0 && upper > 0 && (
            <line
              x1="0"
              x2="100"
              y1={y(0)}
              y2={y(0)}
              vectorEffect="non-scaling-stroke"
              stroke="var(--color-muted)"
            />
          )}
          {series.map((s, i) => (
            <polyline
              key={s.label}
              fill="none"
              stroke={s.color}
              strokeWidth={i ? 2 : 3}
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={i ? '5 4' : undefined}
              points={
                s.values.length === 1
                  ? `49.9,${y(s.values[0])} 50.1,${y(s.values[0])}`
                  : s.values.map((n, j) => `${x(j)},${y(n)}`).join(' ')
              }
            />
          ))}
        </svg>
        <div className="col-start-2 flex justify-between">
          <span className={last === first ? 'mx-auto' : ''}>{first}년</span>
          {last !== first && <span>{last}년</span>}
        </div>
      </div>
      <details className="mt-4 text-sm">
        <summary className="text-primary cursor-pointer font-semibold">연도별 금액 표 보기</summary>
        <DataTable
          className="mt-2 max-h-64"
          caption={card.title + ' 연도별 금액 (원)'}
          headers={['연도', ...series.map((s) => s.label)]}
          rows={points.map(({ year }, i) => [
            year + '년',
            ...series.map((s) => won.format(s.values[i]) + '원'),
          ])}
        />
      </details>
    </ChartCard>
  );
}
