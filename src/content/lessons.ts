const lessonDetails = [
  {
    slug: 'savings',
    menuLabel: '저축 · 시드머니',
    title: '저축과 시드머니',
    question: '저축은 왜 필요할까?',
    description: '저축액과 복리 효과를 비교해 봅니다.',
    actionLabel: '목표 시드머니 계산',
    heading: '저축은 미래의 선택권이다',
    intro: '시드머니를 모으는 이유와 시간에 따른 자산 축적의 차이를 이해합니다.',
  },
  {
    slug: 'retirement',
    menuLabel: '노후자금',
    title: '한국의 노후자금',
    question: '노후에는 얼마나 필요할까?',
    description: '은퇴 후 생활비와 연금의 공백을 살펴봅니다.',
    actionLabel: '노후자금 계산',
    heading: '은퇴 후 소득의 공백을 준비한다',
    intro: '은퇴 기간, 월 생활비, 연금소득을 기준으로 필요한 노후자금을 살펴봅니다.',
  },
  {
    slug: 'allocation',
    menuLabel: '가로저축 · 자산배분',
    title: '가로저축과 자산배분',
    question: '목적별로 돈을 어떻게 나눌까?',
    description: '가로저축과 세로저축의 차이를 알아봅니다.',
    actionLabel: '목적별 배분 실험',
    heading: '목적별로 돈을 나누는 가로저축',
    intro: '가로저축과 세로저축을 비교하고 여러 재무목표를 동시에 준비하는 방식을 이해합니다.',
  },
  {
    slug: 'investment',
    menuLabel: '투자',
    title: '투자의 종류와 필요성',
    question: '투자는 왜 필요할까?',
    description: '투자상품과 수익·위험의 관계를 이해합니다.',
    actionLabel: '수익률 · 물가 시뮬레이션',
    heading: '수익과 위험을 함께 이해하는 투자',
    intro: '금융상품의 수익 구조와 물가 상승에 따른 구매력 변화를 알아봅니다.',
  },
  {
    slug: 'insurance',
    menuLabel: '보험',
    title: '보험의 종류와 필요성',
    question: '위험은 어떻게 대비할까?',
    description: '보험의 유형과 경제적 완충 역할을 살펴봅니다.',
    actionLabel: '위험 상황 비교',
    heading: '경제적 위험을 완충하는 보험',
    intro: '사회보험과 민영보험의 역할, 보장 방식과 위험 상황에 따른 경제적 영향을 이해합니다.',
  },
  {
    slug: 'tax',
    menuLabel: '세금 · 절세',
    title: '세금과 절세',
    question: '세금은 어떻게 계산될까?',
    description: '소득공제, 세액공제, 누진세율을 학습합니다.',
    actionLabel: '누진세율 계산',
    heading: '세금 계산 구조와 합법적인 절세',
    intro: '과세표준, 누진세율, 소득공제와 세액공제의 차이를 단계별로 알아봅니다.',
  },
  {
    slug: 'income-growth',
    menuLabel: '소득 성장',
    title: '연봉 8천만 원 목표',
    question: '8천만 원을 목표로 한다면?',
    description: '역량, 경력, 소득 구조의 변화 경로를 탐색합니다.',
    actionLabel: '목표 연봉 시나리오',
    heading: '연봉 8천만 원까지의 경로',
    intro: '경력과 직무 역량, 소득 구조의 변화가 목표 달성 기간에 어떤 영향을 줄지 살펴봅니다.',
  },
  {
    slug: 'income-gap',
    menuLabel: '소득 격차',
    title: '소득 격차의 본질',
    question: '소득 차이는 왜 생길까?',
    description: '개인 행동과 노동시장 구조를 함께 비교합니다.',
    actionLabel: '저축 여력 비교',
    heading: '소득 격차는 왜 발생하는가?',
    intro: '개인의 행동과 선택뿐 아니라 산업, 기회, 여건 등 구조적 요인을 함께 분석합니다.',
  },
] as const;

export type LessonSlug = (typeof lessonDetails)[number]['slug'];

export type Lesson = (typeof lessonDetails)[number] & {
  readonly number: number;
  readonly href: `/learn/${LessonSlug}`;
};

export const lessons: readonly Lesson[] = lessonDetails.map((details, index) => ({
  ...details,
  number: index + 1,
  href: `/learn/${details.slug}` as const,
}));

export function getLesson(slug: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function getLessonNeighbors(slug: string): {
  previous: Lesson | undefined;
  next: Lesson | undefined;
} {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  return {
    previous: index > 0 ? lessons[index - 1] : undefined,
    next: index >= 0 ? lessons[index + 1] : undefined,
  };
}
