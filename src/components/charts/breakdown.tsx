import { formatWon } from '@/lib/format-won';
import { ChartCard, type ChartCardProps } from './ChartCard';

const palette = ['green', 'blue', 'gold', 'purple', 'red'] as const;

export interface BreakdownProps extends Omit<ChartCardProps, 'children'> {
  items: readonly { label: string; amountWon: number }[];
}

export function Breakdown({
  items,
  variant,
  totalLabel,
  ...card
}: BreakdownProps & {
  variant: 'donut' | 'bar';
  totalLabel: string;
}) {
  const totalWon = items.reduce((sum, item) => sum + item.amountWon, 0);
  const invalid =
    items.some(({ amountWon }) => amountWon < 0) ||
    !Number.isFinite(totalWon) ||
    totalWon > Number.MAX_SAFE_INTEGER;
  if (invalid || !items.length || !totalWon) {
    return (
      <ChartCard {...card}>
        <p className="text-muted text-sm" role="status">
          {invalid
            ? '각 항목에 표시 범위 내의 0원 이상 금액을 입력해 주세요.'
            : !items.length
              ? '표시할 항목이 없습니다.'
              : '합계가 0원이어서 구성비를 표시할 수 없습니다.'}
        </p>
      </ChartCard>
    );
  }

  const segments = items.map(({ label, amountWon }, index) => ({
    label,
    amountWon,
    percent: (amountWon / totalWon) * 100,
    color: `var(--color-chart-${palette[index % palette.length]})`,
  }));
  const isDonut = variant === 'donut';
  return (
    <ChartCard {...card}>
      <div className={isDonut ? 'flex flex-wrap items-center justify-center gap-5' : 'space-y-4'}>
        {isDonut ? (
          <div className="relative grid size-44 place-items-center">
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="absolute inset-0 size-full -rotate-90"
            >
              {segments.map(({ label, percent, color }, index) => {
                const offset = segments.slice(0, index).reduce((sum, s) => sum + s.percent, 0);
                return (
                  <circle
                    key={label}
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke={color}
                    strokeWidth="15"
                    pathLength="100"
                    strokeDasharray={`${percent} 100`}
                    strokeDashoffset={-offset}
                  />
                );
              })}
            </svg>
            <div className="w-28 text-center">
              <p className="type-caption text-muted">{totalLabel}</p>
              <strong className="block text-base tabular-nums">{formatWon(totalWon)}</strong>
            </div>
          </div>
        ) : (
          <div className="bg-page flex h-9 overflow-hidden rounded-lg" aria-hidden="true">
            {segments.map(({ label, percent, color }) => (
              <span key={label} style={{ width: `${percent}%`, backgroundColor: color }} />
            ))}
          </div>
        )}
        <div className="min-w-0 flex-[1_1_14rem]">
          <table className="w-full text-[13px]">
            <caption className="sr-only">{card.title} 항목별 비중과 금액</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">항목</th>
                <th scope="col">비중</th>
                <th scope="col">금액</th>
              </tr>
            </thead>
            <tbody>
              {segments.map(({ label, amountWon, percent, color }) => (
                <tr key={label}>
                  <th scope="row" className="py-1 text-left font-medium">
                    <span
                      aria-hidden="true"
                      className="mr-2 inline-block size-2 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    {label}
                  </th>
                  <td className="text-muted px-2 py-1 text-right tabular-nums">
                    {percent.toLocaleString('ko-KR', { maximumFractionDigits: 2 })}%
                  </td>
                  <td className="py-1 text-right tabular-nums">
                    <span className="amount font-semibold">
                      {amountWon.toLocaleString('ko-KR', { maximumFractionDigits: 0 })}원
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ChartCard>
  );
}
