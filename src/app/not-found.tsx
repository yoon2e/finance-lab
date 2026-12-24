import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="rounded-card border-border bg-surface mx-auto max-w-xl border px-5 py-12 text-center">
      <h1 className="type-section">페이지를 찾을 수 없어요</h1>
      <p className="text-muted mt-3">주소를 확인하거나 전체 개요에서 학습 주제를 선택해 주세요.</p>
      <Link
        href="/"
        className="min-h-button rounded-button bg-primary hover:bg-primary-hover mt-6 inline-flex items-center px-5 text-sm font-bold text-white"
      >
        전체 개요로 돌아가기
      </Link>
    </section>
  );
}
