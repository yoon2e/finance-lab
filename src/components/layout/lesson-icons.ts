import {
  ChartColumn,
  ChartNoAxesCombined,
  ChartPie,
  LockKeyhole,
  PiggyBank,
  ReceiptText,
  ShieldCheck,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import type { LessonSlug } from '@/content/lessons';

export const lessonIcons = {
  savings: PiggyBank,
  retirement: LockKeyhole,
  allocation: ChartPie,
  investment: ChartNoAxesCombined,
  insurance: ShieldCheck,
  tax: ReceiptText,
  'income-growth': TrendingUp,
  'income-gap': ChartColumn,
} satisfies Record<LessonSlug, LucideIcon>;
