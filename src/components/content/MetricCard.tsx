import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { formatWon } from '@/lib/format-won';

const styles = {
  primary: 'bg-selected text-primary',
  neutral: 'bg-info-soft text-ink',
  warning: 'bg-warning-soft text-warning',
  error: 'bg-error-soft text-error-ink',
};

type MetricCardProps = {
  label: string;
  description?: ReactNode;
  variant?: keyof typeof styles;
  className?: string;
} & ({ amountWon: number; value?: never } | { value: string; amountWon?: never });

export function MetricCard({
  label,
  description,
  variant = 'primary',
  className,
  amountWon,
  value,
}: MetricCardProps) {
  return (
    <div className={cn('rounded-metric min-w-0 px-4 py-3.5', styles[variant], className)}>
      <p className="text-[13px] font-medium">{label}</p>
      <p className="type-metric amount mt-1">
        {amountWon === undefined ? value : formatWon(amountWon)}
      </p>
      {description != null && <div className="type-caption text-ink mt-1">{description}</div>}
    </div>
  );
}
