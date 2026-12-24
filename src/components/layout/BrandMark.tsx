import Link from 'next/link';

export function BrandMark() {
  return (
    <Link
      href="/"
      aria-label="Finance Lab 전체 개요"
      className="min-h-button rounded-metric inline-flex shrink-0 items-center gap-2 min-[380px]:gap-3"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 42 42"
        fill="none"
        className="rounded-metric bg-primary size-9 text-white min-[380px]:size-[42px]"
      >
        <path
          d="M11 27V16L21 11L31 16V27M21 11V32M11 21L21 26L31 21"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-ink text-[17px] leading-tight font-[750] whitespace-nowrap max-[335px]:sr-only min-[380px]:text-[21px]">
        Finance Lab
      </span>
    </Link>
  );
}
