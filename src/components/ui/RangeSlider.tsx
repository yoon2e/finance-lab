import type { CSSProperties } from 'react';
import { cn } from '@/lib/cn';
import styles from './RangeSlider.module.css';

const numberFormat = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 10 });

type RangeSliderProps = {
  label: string;
  value: number;
  onValueChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  disabled?: boolean;
  showHeader?: boolean;
  className?: string;
};

export function RangeSlider({
  label,
  value,
  onValueChange,
  min,
  max,
  step = 1,
  unit = '',
  disabled = false,
  showHeader = true,
  className,
}: RangeSliderProps) {
  const valueText = numberFormat.format(value) + unit;
  const percent = max > min ? ((value - min) / (max - min)) * 100 : 0;

  return (
    <div className={cn('min-w-0', className)}>
      {showHeader && (
        <div aria-hidden="true" className="flex flex-wrap items-center justify-between gap-1">
          <span className="text-muted-strong text-sm font-[550]">{label}</span>
          <span className="amount text-primary text-[15px] font-bold">{valueText}</span>
        </div>
      )}
      <input
        type="range"
        aria-label={label}
        aria-valuetext={valueText}
        min={min}
        max={max}
        step={step}
        disabled={disabled || min >= max}
        value={value}
        onChange={(event) => onValueChange(event.currentTarget.valueAsNumber)}
        className={styles.slider}
        style={{ '--progress': `${percent}%` } as CSSProperties}
      />
      <div
        aria-hidden="true"
        className="text-muted-strong flex flex-wrap justify-between gap-1 text-xs tabular-nums"
      >
        <span>
          {numberFormat.format(min)}
          {unit}
        </span>
        <span>
          {numberFormat.format(max)}
          {unit}
        </span>
      </div>
    </div>
  );
}
