import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type EmptyStateProps = { title?: string; description?: ReactNode; className?: string };
export function EmptyState({
  title = '아직 계산 결과가 없습니다.',
  description = '필수 입력값을 설정하면 결과가 표시됩니다.',
  className,
}: EmptyStateProps) {
  return (
    <div
      role="status"
      className={cn(
        'rounded-metric border-border bg-page border border-dashed px-4 py-6 text-center',
        className,
      )}
    >
      <p className="text-[15px] font-semibold">{title}</p>
      {description != null && (
        <div className="text-muted-strong mt-1 text-[13px]">{description}</div>
      )}
    </div>
  );
}
