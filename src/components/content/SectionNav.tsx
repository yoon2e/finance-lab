'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';

type SectionLink = { id: string; label: string };
const defaultSections = [
  { id: 'concept', label: '핵심 개념' },
  { id: 'calculator', label: '직접 살펴보기' },
  { id: 'reflection', label: '나의 해석' },
] as const;

export function SectionNav({ sections = defaultSections }: { sections?: readonly SectionLink[] }) {
  const [activeId, setActiveId] = useState<string | undefined>(sections[0]?.id);

  useEffect(() => {
    let frame = 0;
    function updateActiveSection() {
      frame = 0;
      const root = document.documentElement;
      const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const atEnd =
        window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      let current: string | undefined;
      for (const { id } of sections) {
        const node = document.getElementById(id);
        if (!node) continue;
        if (!current || atEnd || node.getBoundingClientRect().top <= offset + 2) current = id;
      }
      setActiveId(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(updateActiveSection);
    }
    schedule();
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  if (!sections.length) return null;
  return (
    <nav
      aria-label="학습 내용 바로가기"
      className="border-border flex flex-wrap gap-x-4 border-b sm:gap-x-7"
    >
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={'#' + id}
          aria-current={id === activeId ? 'location' : undefined}
          className={cn(
            'min-h-button hover:text-primary inline-flex items-center border-b-2 text-sm sm:text-[15px]',
            id === activeId
              ? 'border-primary text-primary font-bold'
              : 'text-muted-strong border-transparent',
          )}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
