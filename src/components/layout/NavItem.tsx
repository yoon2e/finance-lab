import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

type NavItemProps = {
  href: string;
  label: string;
  icon: LucideIcon;
  isActive: boolean;
};

export function NavItem({ href, label, isActive, icon: Icon }: NavItemProps) {
  return (
    <li>
      <Link
        href={href}
        aria-current={isActive ? 'page' : undefined}
        className={cn(
          'min-h-button rounded-field relative flex items-center gap-3 px-3 py-2 text-sm leading-5 motion-safe:transition-colors',
          isActive
            ? 'bg-selected text-primary before:bg-primary font-bold before:absolute before:inset-y-[7px] before:left-0 before:w-[3px] before:rounded-full'
            : 'text-ink hover:bg-page hover:text-primary font-[450]',
        )}
      >
        <Icon
          aria-hidden="true"
          size={22}
          strokeWidth={1.8}
          className={cn('shrink-0', !isActive && 'text-muted')}
        />
        {label}
      </Link>
    </li>
  );
}
