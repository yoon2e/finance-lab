import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { LessonCard } from '@/components/content/LessonCard';
import { lessonIcons } from '@/components/layout/lesson-icons';
import { lessons } from '@/content/lessons';
import { cn } from '@/lib/cn';

const learningSteps = [
  { title: '모으기', topics: '저축 · 시드머니', color: 'bg-[#93cdb1]' },
  { title: '지키기', topics: '보험 · 세금', color: 'bg-[#e2c58d]' },
  { title: '성장시키기', topics: '투자 · 소득', color: 'bg-[#9cb5d3]' },
];

export default function HomePage() {
  return (
    <>
      <section
        aria-labelledby="home-title"
        className="rounded-hero bg-brand-dark grid items-center gap-6 px-5 py-6 text-white sm:px-8 md:min-h-[273px] md:grid-cols-[minmax(0,1fr)_35.42%] md:pr-9"
      >
        <div>
          <h1 id="home-title" className="type-hero">
            금융을 이해하고,
            <br />
            경제적 선택을 설계하다
          </h1>
          <p className="text-brand-copy mt-4 text-[15px] leading-relaxed sm:text-base">
            저축부터 투자, 보험, 세금, 경제적 성장까지 <br className="hidden sm:block" />
            금융의 기본 원리를 직접 계산하고 살펴봅니다.
          </p>
          <Link
            href={lessons[0].href}
            className="rounded-field bg-brand-action text-brand-dark hover:bg-surface min-h-button mt-4 inline-flex min-w-[170px] items-center justify-center gap-2 px-4 py-2 text-[13px] font-bold focus-visible:outline-white"
          >
            금융 학습 시작하기
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ol
          aria-label="금융 학습 순서"
          className="rounded-lesson bg-brand-panel grid gap-5 px-[15px] py-5 md:min-h-[220px] md:content-center"
        >
          {learningSteps.map(({ title, topics, color }, index) => (
            <li
              key={title}
              className="relative flex items-center gap-3.5 after:absolute after:top-[calc(50%+18px)] after:left-4 after:h-[13px] after:w-0.5 after:rounded-full after:bg-[#7c9d91] last:after:hidden"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'text-brand-dark grid size-[34px] shrink-0 place-items-center rounded-full text-[13px] font-[750]',
                  color,
                )}
              >
                {index + 1}
              </span>
              <div>
                <p className="text-lg leading-6 font-bold">{title}</p>
                <p className="text-brand-muted text-[13px] leading-[21px]">{topics}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="lesson-list-title" className="mt-6">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2
            id="lesson-list-title"
            className="text-[22px] leading-[1.3] font-[750] sm:text-[25px]"
          >
            금융 학습 콘텐츠
          </h2>
          <p className="text-muted-strong text-[13px] font-medium">개념 설명 · 계산 · 나의 해석</p>
        </div>
        <ul className="grid gap-4 md:grid-cols-2">
          {lessons.map((lesson) => {
            const Icon = lessonIcons[lesson.slug];
            return (
              <li className="min-w-0" key={lesson.slug}>
                <LessonCard {...lesson} icon={<Icon size={24} strokeWidth={1.8} />} />
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
