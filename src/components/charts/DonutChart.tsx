import { Breakdown, type BreakdownProps } from './breakdown';

export function DonutChart({
  totalLabel = '합계',
  ...props
}: BreakdownProps & { totalLabel?: string }) {
  return <Breakdown {...props} variant="donut" totalLabel={totalLabel} />;
}
