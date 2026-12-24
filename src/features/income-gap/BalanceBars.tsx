import { ChartCard } from '@/components/charts/ChartCard';
import { displayAmount } from '../shared/Result';

type BalanceBarsProps = { title: string; aWon: number; bWon: number };

export function BalanceBars({ title, aWon, bWon }: BalanceBarsProps) {
  const min = Math.min(0, aWon, bWon);
  const max = Math.max(0, aWon, bWon);
  const span = max - min || 1;
  const zero = (-min / span) * 100;
  const rows = [
    { label: 'A', amountWon: aWon, color: 'bg-chart-blue' },
    { label: 'B', amountWon: bWon, color: 'bg-chart-green' },
  ];
  return (
    <ChartCard
      title={title}
      description={min < 0 ? '0원 기준선 왼쪽은 적자, 오른쪽은 잉여입니다.' : undefined}
    >
      <dl className="space-y-4">
        {rows.map(({ label, amountWon, color }) => (
          <div
            key={label}
            className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 text-sm"
          >
            <dt className="font-bold">{label}</dt>
            <dd className="text-right font-semibold tabular-nums">
              <span className="amount">{displayAmount(amountWon)}</span>
              {Math.abs(amountWon) >= 10_000 && amountWon % 10_000 !== 0 && (
                <span className="type-caption text-muted ml-1">
                  ({amountWon.toLocaleString('ko-KR')}원)
                </span>
              )}
              {amountWon < 0 && <span className="text-error ml-1">적자</span>}
              <div
                aria-hidden="true"
                className="bg-page relative mt-1 h-7 overflow-hidden rounded-md"
              >
                <div
                  className={`absolute inset-y-0 rounded-sm ${color}`}
                  style={{
                    left: ((Math.min(0, amountWon) - min) / span) * 100 + '%',
                    width: (Math.abs(amountWon) / span) * 100 + '%',
                  }}
                />
                <div
                  className="bg-ink absolute inset-y-0 w-px"
                  style={{
                    left: zero + '%',
                    transform: zero === 100 ? 'translateX(-100%)' : undefined,
                  }}
                />
              </div>
            </dd>
          </div>
        ))}
      </dl>
    </ChartCard>
  );
}
