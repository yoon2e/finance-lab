'use client';

import { Menu, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { Sidebar } from './Sidebar';

export function MobileDrawer() {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const desktop = window.matchMedia('(min-width: 64rem)');
    const closeOnDesktop = () => {
      if (desktop.matches) dialog.close();
    };

    // 네이티브 모달이 포커스를 내부에 유지하고 닫을 때 메뉴 버튼으로 돌려준다.
    dialog.showModal();
    dialog.scrollTop = 0;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    desktop.addEventListener('change', closeOnDesktop);
    closeOnDesktop();

    return () => {
      desktop.removeEventListener('change', closeOnDesktop);
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        aria-label="학습 목차 열기"
        aria-haspopup="dialog"
        aria-controls={id}
        aria-expanded={isOpen}
        className="rounded-field text-primary grid size-11 shrink-0 place-items-center lg:hidden"
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          setIsOpen(true);
        }}
      >
        <span className="rounded-field bg-selected grid size-10 place-items-center">
          <Menu aria-hidden="true" size={24} />
        </span>
      </button>
      <dialog
        ref={dialogRef}
        id={id}
        aria-label="학습 목차"
        onClose={(event) => {
          if (!event.currentTarget.open) setIsOpen(false);
        }}
        onClick={(event) => {
          const target = event.target;
          if (
            target === event.currentTarget ||
            (target instanceof Element && target.closest('a[href]'))
          ) {
            event.currentTarget.close();
          }
        }}
        className="rounded-l-metric bg-surface text-ink backdrop:bg-brand-dark/45 fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-[17.5rem] max-w-[90vw] overflow-y-auto overscroll-contain p-0"
      >
        <div className="relative min-h-full pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
          <button
            type="button"
            aria-label="학습 목차 닫기"
            className="rounded-field text-primary hover:bg-selected absolute top-[calc(env(safe-area-inset-top)+2px)] right-1.5 grid size-11 place-items-center"
            onClick={() => dialogRef.current?.close()}
          >
            <X aria-hidden="true" size={22} />
          </button>
          <Sidebar mobile />
        </div>
      </dialog>
    </>
  );
}
