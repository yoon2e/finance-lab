import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface ChartCardProps {
  title: string;
  description?: string;
  className?: string;
  children: ReactNode;
}

export function ChartCard({ title, description, className, children }: ChartCardProps) {
  return (
    <figure
      className={cn('rounded-card border-border bg-surface min-w-0 border p-4 sm:p-6', className)}
    >
      <figcaption className="mb-4">
        <span className="type-card block">{title}</span>
        {description && <span className="text-muted mt-1 block text-[13px]">{description}</span>}
      </figcaption>
      {children}
    </figure>
  );
}
