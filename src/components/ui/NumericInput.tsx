import { useId } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/cn';

type NumericInputProps = Omit<
  ComponentPropsWithoutRef<'input'>,
  'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max' | 'step'
> & {
  label: string;
  unit: string;
  value: string;
  onValueChange: (text: string) => void;
  helperText?: string;
  error?: string;
};

export function NumericInput({
  id,
  label,
  value,
  onValueChange,
  unit,
  helperText,
  error,
  disabled,
  className,
  inputMode = 'decimal',
  'aria-describedby': describedBy,
  ...rest
}: NumericInputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = fieldId + '-hint';
  const errorId = fieldId + '-error';
  const descriptions = [describedBy, helperText && hintId, error && errorId]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cn('min-w-0', className)}>
      <label htmlFor={fieldId} className="text-muted mb-1.5 block text-sm font-medium">
        {label}
        <span className="sr-only"> ({unit})</span>
      </label>
      <div
        className={cn(
          'h-field rounded-field flex items-center gap-3 border px-3.5 focus-within:ring-2 focus-within:ring-offset-2',
          error
            ? 'border-error focus-within:ring-error'
            : 'border-border focus-within:border-primary focus-within:ring-focus',
          disabled ? 'bg-disabled text-disabled-ink' : 'bg-surface text-ink',
        )}
      >
        <input
          {...rest}
          id={fieldId}
          type="text"
          inputMode={inputMode}
          autoComplete={rest.autoComplete ?? 'off'}
          value={value}
          onChange={(event) => onValueChange(event.currentTarget.value)}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={descriptions || undefined}
          className="h-full min-w-0 flex-1 bg-transparent text-[19px] font-semibold tabular-nums focus-visible:outline-hidden"
        />
        <span aria-hidden="true" className="text-muted-strong shrink-0 text-[13px]">
          {unit}
        </span>
      </div>
      {helperText && (
        <p className="text-muted mt-1.5 text-[13px]" id={hintId}>
          {helperText}
        </p>
      )}
      <p aria-live="polite" id={errorId} className="type-caption text-error mt-1.5 empty:hidden">
        {error}
      </p>
    </div>
  );
}
