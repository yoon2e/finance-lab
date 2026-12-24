import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ConceptCard } from '@/components/content/ConceptCard';
import { PageTitle } from '@/components/content/PageTitle';
import { SectionNav } from '@/components/content/SectionNav';
import { PageNav } from '@/components/layout/PageNav';
import { Badge } from '@/components/ui/Badge';
import { lessonConcepts } from '@/content/lesson-concepts';
import { getLesson, lessons } from '@/content/lessons';
import { LessonCalculator } from '@/features/LessonCalculator';

const sections = [
  { id: 'concepts', label: '핵심 개념' },
  { id: 'calculator', label: '직접 살펴보기' },
] as const;

type LessonPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return lessons.map(({ slug }) => ({ slug }));
}

async function resolveLesson(params: LessonPageProps['params']) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();
  return lesson;
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { title, intro } = await resolveLesson(params);
  return { title, description: intro };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const lesson = await resolveLesson(params);
  const current = String(lesson.number).padStart(2, '0');
  const total = String(lessons.length).padStart(2, '0');
  return (
    <>
      <PageTitle
        eyebrow={
          <Badge>
            주제 {current} / {total}
          </Badge>
        }
        title={lesson.heading}
        description={lesson.intro}
      />
      <div className="mt-5">
        <SectionNav sections={sections} />
      </div>
      <section id="concepts" className="mt-6" aria-labelledby="concept-title">
        <h2 id="concept-title" className="sr-only">
          <span id="concept" />
          핵심 개념
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {lessonConcepts[lesson.slug].map(([title, description]) => (
            <ConceptCard key={title} title={title}>
              {description}
            </ConceptCard>
          ))}
        </div>
      </section>
      <LessonCalculator slug={lesson.slug} />
      <PageNav slug={lesson.slug} />
    </>
  );
}
