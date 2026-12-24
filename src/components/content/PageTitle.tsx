import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface PageTitleProps {
  title: string;
  description?: ReactNode;
  eyebrow?: ReactNode;
  className?: string;
}

export function PageTitle({ title, description, eyebrow, className }: PageTitleProps) {
  return (
    <header className={cn('min-w-0', className)}>
      {eyebrow != null && <div className="mb-3">{eyebrow}</div>}
      <h1 className="type-page text-ink">{title}</h1>
      {description != null && <div className="type-body text-muted-strong mt-1">{description}</div>}
    </header>
  );
}
