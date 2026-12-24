import type { ReactNode } from 'react';
import { MetricCard } from '@/components/content/MetricCard';
import { formatWon } from '@/lib/format-won';

const whole = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 0 });
export function won(value: number) {
  if (value !== 0 && Math.abs(value) < 0.5) return value < 0 ? '1원 미만 손실' : '1원 미만';
  return whole.format(value) + '원';
}

export function displayAmount(value: number) {
  if (Math.abs(value) < 10000) return won(value);
  return (value % 10000 === 0 ? '' : '약 ') + formatWon(value);
}

export function MoneyMetric({
  label,
  amount,
  variant = 'primary',
}: {
  label: string;
  amount: number;
  variant?: 'primary' | 'neutral' | 'warning' | 'error';
}) {
  return (
    <MetricCard
      label={label}
      value={displayAmount(amount)}
      variant={variant}
      className="[overflow-wrap:anywhere]"
      description={Math.abs(amount) >= 10000 && amount % 10000 !== 0 ? won(amount) : undefined}
    />
  );
}

export function Metrics({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-w-0 gap-3 sm:grid-cols-2" aria-live="polite" aria-atomic="true">
      {children}
    </div>
  );
}
