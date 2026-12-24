import type { ComponentType } from 'react';
import type { LessonSlug } from '@/content/lessons';
import { AllocationCalculator } from './allocation/AllocationCalculator';
import { IncomeGapCalculator } from './income-gap/IncomeGapCalculator';
import { IncomeGrowthCalculator } from './income-growth/IncomeGrowthCalculator';
import { InsuranceCalculator } from './insurance/InsuranceCalculator';
import { InvestmentCalculator } from './investment/InvestmentCalculator';
import { RetirementCalculator } from './retirement/RetirementCalculator';
import { SavingsCalculator } from './savings/SavingsCalculator';
import { TaxCalculator } from './tax/TaxCalculator';

const calculators = {
  savings: SavingsCalculator,
  retirement: RetirementCalculator,
  allocation: AllocationCalculator,
  investment: InvestmentCalculator,
  insurance: InsuranceCalculator,
  tax: TaxCalculator,
  'income-growth': IncomeGrowthCalculator,
  'income-gap': IncomeGapCalculator,
} satisfies Record<LessonSlug, ComponentType>;

export function LessonCalculator({ slug }: { slug: LessonSlug }) {
  const Calculator = calculators[slug];
  return <Calculator key={slug} />;
}
