import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface SectionTitleProps {
  title: string;
  description?: ReactNode;
  id?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionTitle({ title, description, id, action, className }: SectionTitleProps) {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-2',
        className,
      )}
    >
      <div className="min-w-0">
        <h2 id={id} className="type-section text-ink">
          {title}
        </h2>
        {description != null && <div className="text-muted-strong mt-1 text-sm">{description}</div>}
      </div>
      {action}
    </div>
  );
}
