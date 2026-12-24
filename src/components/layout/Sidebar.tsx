'use client';

import { House } from 'lucide-react';
import { useSelectedLayoutSegments } from 'next/navigation';
import { lessons } from '@/content/lessons';
import { cn } from '@/lib/cn';
import { BrandMark } from './BrandMark';
import { NavItem } from './NavItem';
import { lessonIcons } from './lesson-icons';

export function Sidebar({ mobile = false }: { mobile?: boolean }) {
  const segments = useSelectedLayoutSegments();
  const currentSlug = segments.length === 2 && segments[0] === 'learn' ? segments[1] : undefined;
  return (
    <>
      {!mobile && (
        <div className="border-border mx-[26px] border-b pt-[29px] pb-[19px] pl-0.5 leading-none">
          <BrandMark />
        </div>
      )}
      <nav aria-label="학습 목차" className={cn('pb-6', mobile ? 'px-2.5' : 'px-4')}>
        <p
          className={cn(
            'text-muted font-[650]',
            mobile
              ? 'flex min-h-12 items-center pr-12 pl-2 text-[13px]'
              : 'type-caption mt-[22px] mb-2 pl-3',
          )}
        >
          학습 목차
        </p>
        <ul className={cn('grid', mobile ? 'gap-1.5' : 'gap-2')}>
          <NavItem href="/" icon={House} label="전체 개요" isActive={segments.length === 0} />
          {lessons.map((lesson) => (
            <NavItem
              key={lesson.slug}
              href={lesson.href}
              label={lesson.menuLabel}
              icon={lessonIcons[lesson.slug]}
              isActive={currentSlug === lesson.slug}
            />
          ))}
        </ul>
      </nav>
    </>
  );
}
