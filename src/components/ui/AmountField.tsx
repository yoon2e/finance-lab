import { readAmount } from '@/lib/read-amount';
import type { AmountRange } from '@/lib/read-amount';
import { NumericInput } from './NumericInput';
import { RangeSlider } from './RangeSlider';

type AmountFieldProps = {
  label: string;
  value: string;
  onValueChange: (text: string) => void;
  range?: AmountRange;
  disabled?: boolean;
  helperText?: string;
  id?: string;
};

export function AmountField({
  range,
  value,
  onValueChange,
  label,
  disabled,
  ...props
}: AmountFieldProps) {
  const { amountWon, error } = readAmount(value, range);
  return (
    <div className="min-w-0">
      <NumericInput
        {...props}
        label={label}
        unit="만 원"
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        error={disabled ? undefined : error}
      />
      {range && amountWon !== null && (
        <RangeSlider
          label={label + ' 조절'}
          showHeader={false}
          unit="만 원"
          min={range.minManwon}
          max={range.maxManwon}
          step={range.stepManwon}
          value={amountWon / 10_000}
          disabled={disabled}
          onValueChange={(next) => onValueChange(String(next))}
        />
      )}
    </div>
  );
}
