import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { cn } from '@/lib/cn';

interface LessonCardProps {
  href: string;
  number: number;
  title: string;
  question: string;
  description: string;
  actionLabel: string;
  icon?: ReactNode;
  className?: string;
}

export function LessonCard({
  href,
  number,
  title,
  question,
  description,
  actionLabel,
  icon,
  className,
}: LessonCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group rounded-lesson border-border bg-surface hover:border-primary focus-visible:border-primary flex h-full min-w-0 flex-col border px-5 py-4 transition-colors',
        className,
      )}
    >
      <div className="flex items-center gap-3.5">
        <span
          aria-hidden="true"
          className="rounded-metric bg-selected text-primary grid size-[47px] shrink-0 place-items-center"
        >
          {icon ?? <BookOpen size={24} />}
        </span>
        <div className="min-w-0">
          <span className="type-caption text-muted block font-semibold">
            주제 {String(number).padStart(2, '0')}
          </span>
          <h3 className="text-ink text-xl font-[750]">{title}</h3>
        </div>
      </div>
      <p className="text-ink mt-3 text-sm font-semibold">{question}</p>
      <p className="text-muted mt-0.5 text-[13px]">{description}</p>
      <span className="text-primary mt-auto flex items-center justify-between gap-2 pt-2 text-[13px] font-[650]">
        {actionLabel}
        <ArrowRight
          size={19}
          aria-hidden="true"
          className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
