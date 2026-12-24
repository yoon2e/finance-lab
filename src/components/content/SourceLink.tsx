import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/cn';

interface SourceLinkProps {
  href: string;
  title: string;
  asOf?: string;
  note?: string;
  className?: string;
}

export function SourceLink({ href, title, asOf, note, className }: SourceLinkProps) {
  return (
    <div
      className={cn('rounded-metric border-border bg-surface min-w-0 border px-4 py-3', className)}
    >
      <p className="text-muted text-[13px] font-bold">참고 자료</p>
      <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary inline-flex min-w-0 items-center gap-1 text-sm font-bold underline-offset-4 hover:underline"
        >
          <span>{title}</span>
          <ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
          <span className="sr-only">(새 탭에서 열림)</span>
        </a>
        {(asOf || note) && (
          <span className="type-caption text-muted">
            {[asOf, note].filter(Boolean).join(' · ')}
          </span>
        )}
      </div>
    </div>
  );
}
