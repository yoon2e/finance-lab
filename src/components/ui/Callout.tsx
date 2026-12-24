import type { ReactNode } from 'react';
import { CircleAlert, Info } from 'lucide-react';
import { cn } from '@/lib/cn';

type CalloutProps = { children: ReactNode; className?: string };

export function InfoCallout({ children, className }: CalloutProps) {
  return (
    <div
      role="note"
      className={cn(
        'rounded-button bg-selected text-primary flex items-start gap-2.5 p-4 text-[13px]',
        className,
      )}
    >
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function ErrorCallout({ children, className }: CalloutProps) {
  return (
    <div
      role="alert"
      className={cn(
        'rounded-button bg-error-soft text-error-ink flex items-start gap-2.5 p-4 text-[13px]',
        className,
      )}
    >
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
