import { LoaderCircle } from 'lucide-react';
import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/cn';

const buttonStyles = {
  primary:
    'bg-primary text-surface enabled:hover:bg-primary-hover enabled:active:bg-primary-pressed',
  soft: 'bg-selected text-primary enabled:hover:bg-highlight enabled:active:text-primary-pressed',
  outline:
    'border border-border bg-surface text-primary enabled:hover:border-primary enabled:active:bg-selected',
  text: 'text-primary enabled:hover:underline enabled:active:text-primary-pressed',
};

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: keyof typeof buttonStyles;
  isLoading?: boolean;
  loadingLabel?: string;
};

export function Button({
  variant = 'primary',
  type = 'button',
  isLoading = false,
  loadingLabel = '처리 중…',
  disabled,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(
        'min-h-button rounded-button inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-bold motion-safe:transition-colors',
        buttonStyles[variant],
        !isLoading && 'disabled:bg-disabled disabled:text-disabled-ink disabled:border-transparent',
        className,
      )}
    >
      {isLoading ? (
        <>
          <LoaderCircle aria-hidden="true" className="size-4 motion-safe:animate-spin" />
          {loadingLabel}
        </>
      ) : (
        children
      )}
    </button>
  );
}
