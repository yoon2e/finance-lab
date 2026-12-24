import { describe, expect, it } from 'vitest';
import { getLesson, getLessonNeighbors, lessons } from './lessons';

describe('학습 목차', () => {
  it('학습 경로는 고유하고 순서대로 번호를 매긴다', () => {
    expect(new Set(lessons.map(({ href }) => href)).size).toBe(lessons.length);
    lessons.forEach((lesson, index) => {
      expect(lesson.number).toBe(index + 1);
      expect(lesson.href).toBe(`/learn/${lesson.slug}`);
      expect(getLesson(lesson.slug)).toBe(lesson);
    });
  });

  it('첫 주제 이전과 마지막 주제 다음에는 학습 페이지가 없다', () => {
    expect(getLessonNeighbors('savings').previous).toBeUndefined();
    expect(getLessonNeighbors('income-gap').next).toBeUndefined();
  });

  it('이전·다음 주제가 양방향으로 연결된다', () => {
    lessons.slice(1).forEach((current, index) => {
      const previous = lessons[index];
      expect(getLessonNeighbors(previous.slug).next).toBe(current);
      expect(getLessonNeighbors(current.slug).previous).toBe(previous);
    });
  });

  it.each(['', 'unknown', 'Savings', 'tax/extra'])('등록되지 않은 주소 "%s"를 거부한다', (slug) => {
    expect(getLesson(slug)).toBeUndefined();
    expect(getLessonNeighbors(slug)).toEqual({ previous: undefined, next: undefined });
  });
});
