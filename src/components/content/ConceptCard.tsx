import type { ReactNode } from 'react';
import { Lightbulb } from 'lucide-react';
import { cn } from '@/lib/cn';

interface ConceptCardProps {
  title: string;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}

export function ConceptCard({ title, children, icon, className }: ConceptCardProps) {
  return (
    <article
      className={cn('rounded-concept border-border bg-surface min-w-0 border p-[18px]', className)}
    >
      <h3 className="text-ink flex items-center gap-3 text-[17px] leading-snug font-bold">
        <span aria-hidden="true" className="text-primary shrink-0">
          {icon ?? <Lightbulb size={22} />}
        </span>
        {title}
      </h3>
      <div className="text-muted mt-2.5 text-sm leading-[1.5]">{children}</div>
    </article>
  );
}
