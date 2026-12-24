import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface CalculatorPanelProps {
  inputs: ReactNode;
  results: ReactNode;
  resultTitle: string;
  inputTitle?: string;
  inputDescription?: ReactNode;
  resultDescription?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function CalculatorPanel({
  inputs,
  results,
  resultTitle,
  inputTitle = '계산 조건',
  inputDescription,
  resultDescription,
  actions,
  className,
}: CalculatorPanelProps) {
  return (
    <div
      className={cn(
        'grid min-w-0 gap-[18px] xl:grid-cols-[minmax(18rem,33.515%)_minmax(0,1fr)]',
        className,
      )}
    >
      <section className="rounded-card border-border bg-surface flex min-w-0 flex-col border p-5 sm:p-6">
        <h3 className="type-card text-ink">{inputTitle}</h3>
        {inputDescription != null && (
          <div className="text-muted mt-1 text-[13px]">{inputDescription}</div>
        )}
        <div className="my-5 grid min-w-0 gap-4 last:mb-0">{inputs}</div>
        {actions != null && <div className="mt-auto">{actions}</div>}
      </section>
      <section className="rounded-card border-border bg-surface min-w-0 border p-5 sm:p-6">
        <h3 className="type-card text-ink">{resultTitle}</h3>
        {resultDescription != null && (
          <div className="text-muted mt-1 text-[13px]">{resultDescription}</div>
        )}
        <div className="mt-4 min-w-0 space-y-4">{results}</div>
      </section>
    </div>
  );
}
