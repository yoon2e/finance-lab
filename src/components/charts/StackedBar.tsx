import { Breakdown, type BreakdownProps } from './breakdown';

export function StackedBar(props: BreakdownProps) {
  return <Breakdown {...props} variant="bar" totalLabel="합계" />;
}
