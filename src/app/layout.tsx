import type { Metadata } from 'next';
import { AppShell } from '@/components/layout/AppShell';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Finance Lab | 파이낸스 랩',
    template: '%s | Finance Lab',
  },
  description:
    '저축, 투자, 보험, 세금, 노후 준비 등 다양한 금융 개념을 이해하고 계산과 시뮬레이션을 통해 직접 살펴볼 수 있는 금융 학습 사이트입니다.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko">
      <body className="min-h-screen antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
