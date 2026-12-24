'use client';

import Link from 'next/link';
import { useSelectedLayoutSegments } from 'next/navigation';
import { getLesson } from '@/content/lessons';

export function Breadcrumb() {
  const segments = useSelectedLayoutSegments();
  const lesson =
    segments.length === 2 && segments[0] === 'learn' ? getLesson(segments[1]) : undefined;
  const title =
    segments.length === 0 ? '전체 개요' : (lesson?.title ?? '페이지를 찾을 수 없습니다');
  return (
    <nav aria-label="현재 위치" className="lab-content min-w-0">
      <ol className="flex items-center gap-3 text-sm">
        <li>
          <Link href="/" className="text-muted font-medium hover:underline">
            금융 학습
          </Link>
        </li>
        <li aria-hidden="true" className="text-muted">
          /
        </li>
        <li aria-current="page" className="text-ink truncate font-bold">
          {title}
        </li>
      </ol>
    </nav>
  );
}
