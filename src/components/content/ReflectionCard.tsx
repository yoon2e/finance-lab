import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface ReflectionCardProps {
  children: ReactNode;
  summary: ReactNode;
  title?: string;
  id?: string;
  className?: string;
}

export function ReflectionCard({
  children,
  summary,
  title = '나의 생각 및 해석',
  id,
  className,
}: ReflectionCardProps) {
  return (
    <section
      id={id}
      className={cn(
        'rounded-reflection border-border border-l-primary bg-surface min-w-0 border border-l-[5px] p-5 sm:p-6',
        className,
      )}
    >
      <h2 className="type-card text-ink">{title}</h2>
      <div className="text-muted mt-2.5 space-y-2 text-[15px] leading-relaxed">{children}</div>
      <div className="border-border mt-4 flex flex-col gap-1 border-t pt-3 sm:flex-row sm:items-baseline sm:gap-5">
        <span className="text-primary shrink-0 text-[13px] font-bold">핵심 정리</span>
        <div className="text-ink min-w-0 text-sm font-[550]">{summary}</div>
      </div>
    </section>
  );
}
