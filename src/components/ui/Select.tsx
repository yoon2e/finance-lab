import { ChevronDown } from 'lucide-react';
import { useId } from 'react';
import { cn } from '@/lib/cn';

type SelectProps = {
  label: string;
  value: string;
  options: readonly { value: string; label: string; disabled?: boolean }[];
  onValueChange: (value: string) => void;
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  helperText?: string;
  className?: string;
};

export function Select({
  label,
  value,
  options,
  onValueChange,
  id,
  name,
  disabled,
  required,
  error,
  helperText,
  className,
}: SelectProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const descriptionId = `${fieldId}-description`;
  const description = error || helperText;

  return (
    <div className={cn('grid min-w-0 gap-2', className)}>
      <label htmlFor={fieldId} className="text-muted-strong text-sm font-[550]">
        {label}
      </label>
      <div className="relative min-w-0">
        <select
          id={fieldId}
          name={name}
          value={value}
          onChange={(event) => onValueChange(event.currentTarget.value)}
          disabled={disabled}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={description ? descriptionId : undefined}
          className={cn(
            'min-h-button rounded-field bg-surface text-ink disabled:bg-page disabled:text-disabled-ink w-full appearance-none truncate border py-2 pr-10 pl-3.5 text-base font-[550] md:text-[15px] forced-colors:appearance-auto',
            error ? 'border-error ring-error ring-1' : 'border-border focus:border-primary',
          )}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="text-muted-strong pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 forced-colors:hidden"
        />
      </div>
      {description && (
        <p
          id={descriptionId}
          role={error ? 'alert' : undefined}
          className={
            error ? 'type-caption text-error font-semibold' : 'text-muted-strong text-[13px]'
          }
        >
          {description}
        </p>
      )}
    </div>
  );
}
