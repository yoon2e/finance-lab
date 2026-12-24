import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/cn';

const badgeStyles = {
  topic: 'bg-highlight text-primary',
  success: 'bg-selected text-primary',
  warning: 'bg-warning-soft text-warning',
  error: 'bg-error-soft text-error-ink',
};

type BadgeProps = ComponentPropsWithoutRef<'span'> & {
  variant?: keyof typeof badgeStyles;
};

export function Badge({ variant = 'topic', className, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={cn(
        'inline-flex min-h-7 items-center justify-center gap-1 rounded-full px-4 py-1 text-xs font-[650]',
        badgeStyles[variant],
        className,
      )}
    />
  );
}
