import { useState, type ReactNode } from 'react';
import { CalculatorPanel } from '@/components/content/CalculatorPanel';
import { SectionTitle } from '@/components/content/SectionTitle';
import { AmountField } from '@/components/ui/AmountField';
import { Button } from '@/components/ui/Button';
import { ErrorCallout, InfoCallout } from '@/components/ui/Callout';
import { EmptyState } from '@/components/ui/EmptyState';
import { NumericInput } from '@/components/ui/NumericInput';
import { RangeSlider } from '@/components/ui/RangeSlider';
import { evaluate, initialValues, type Fields } from './fields';

type FormProps<K extends string, R> = {
  title: string;
  description: string;
  fields: Fields<K>;
  resultTitle: string;
  note: ReactNode;
  calculate: (values: Record<K, number>) => R;
  renderResults: (result: R, values: Record<K, number>) => ReactNode;
};

export function CalculatorForm<K extends string, R>({
  title,
  description,
  fields,
  resultTitle,
  note,
  calculate,
  renderResults,
}: FormProps<K, R>) {
  const [raw, setRaw] = useState(() => initialValues(fields));
  const state = evaluate(fields, raw, calculate);
  const inputs = (Object.keys(fields) as K[]).map((key) => {
    const field = fields[key];
    const { value, error } = state.parsed[key];
    const input = {
      label: field.label,
      value: raw[key],
      onValueChange: (text: string) => setRaw((prev) => ({ ...prev, [key]: text })),
    };
    const position = value === null ? null : field.kind === 'money' ? value / 10000 : value;
    const slider = field.slider;
    // 슬라이더의 눈금 밖에서도 직접 입력한 원 단위 금액과 소수 비율을 그대로 유지한다.
    const within =
      slider &&
      position !== null &&
      position >= slider[0] &&
      position <= slider[1] &&
      Math.abs(
        (position - slider[0]) / slider[2] - Math.round((position - slider[0]) / slider[2]),
      ) < 1e-8;
    return (
      <div key={key} className="min-w-0">
        {field.kind === 'money' ? (
          <AmountField {...input} helperText={field.helperText} />
        ) : (
          <NumericInput
            {...input}
            unit={field.unit}
            inputMode={field.kind === 'integer' ? 'numeric' : field.min < 0 ? 'text' : 'decimal'}
            error={error}
          />
        )}
        {within && slider && position !== null && (
          <RangeSlider
            label={field.label + ' 조절'}
            unit={field.kind === 'money' ? '만 원' : field.unit}
            showHeader={false}
            min={slider[0]}
            max={slider[1]}
            step={slider[2]}
            value={position}
            onValueChange={(next) => input.onValueChange(String(next))}
          />
        )}
      </div>
    );
  });
  return (
    <section id="calculator" aria-labelledby="calculator-title" className="mt-9 min-w-0 space-y-4">
      <SectionTitle id="calculator-title" title={title} description={description} />
      <CalculatorPanel
        inputs={inputs}
        resultTitle={resultTitle}
        inputDescription="조건을 바꾸면 결과가 바로 달라집니다."
        actions={
          <Button className="w-full" variant="soft" onClick={() => setRaw(initialValues(fields))}>
            조건 초기화
          </Button>
        }
        results={
          state.status === 'ready' ? (
            renderResults(state.result, state.values)
          ) : state.status === 'error' ? (
            <ErrorCallout>{state.message}</ErrorCallout>
          ) : (
            <EmptyState
              title="입력값을 확인해 주세요."
              description="모든 항목을 올바르게 입력하면 다시 계산합니다."
            />
          )
        }
      />
      <InfoCallout>{note}</InfoCallout>
    </section>
  );
}
