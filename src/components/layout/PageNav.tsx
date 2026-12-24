import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { getLessonNeighbors, type LessonSlug } from '@/content/lessons';

export function PageNav({ slug }: { slug: LessonSlug }) {
  const { previous, next } = getLessonNeighbors(slug);
  return (
    <nav
      aria-label="학습 주제 이동"
      className="rounded-field border-border bg-surface text-primary mt-6 grid grid-cols-2 border text-[13px] font-[650] sm:text-sm"
    >
      <Link
        className="rounded-field hover:bg-selected flex min-h-[50px] items-center gap-1 py-2 pr-2 pl-2 sm:pl-4"
        href={previous?.href ?? '/'}
      >
        <ChevronLeft size={17} aria-hidden="true" className="shrink-0" />
        <span>
          <span className="sr-only">{previous && '이전 주제 '}</span>
          {previous?.title ?? '전체 개요'}
        </span>
      </Link>
      <Link
        className="rounded-field hover:bg-selected flex min-h-[50px] items-center justify-end gap-1 py-2 pr-2 pl-2 text-right sm:pr-4"
        href={next?.href ?? '/'}
      >
        <span>
          <span className="sr-only">{next && '다음 주제 '}</span>
          {next?.title ?? '전체 개요로 돌아가기'}
        </span>
        <ChevronRight size={17} aria-hidden="true" className="shrink-0" />
      </Link>
    </nav>
  );
}
