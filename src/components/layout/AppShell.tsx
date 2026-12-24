import type { ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { SiteFooter } from './SiteFooter';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main-content"
        className="focus:rounded-button focus:bg-brand-dark sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-3 focus:text-white"
      >
        본문 바로가기
      </a>
      <aside className="w-sidebar border-border bg-surface fixed inset-y-0 left-0 z-30 hidden overflow-y-auto overscroll-contain border-r lg:block">
        <Sidebar />
      </aside>
      <div className="lg:pl-sidebar flex min-h-dvh min-w-0 flex-col">
        <Header />
        <main
          id="main-content"
          tabIndex={-1}
          className="lab-content flex-1 pt-5 focus:outline-none md:pt-[26px]"
        >
          {children}
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
