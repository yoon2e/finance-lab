import { BrandMark } from './BrandMark';
import { Breadcrumb } from './Breadcrumb';
import { MobileDrawer } from './MobileDrawer';

export function Header() {
  return (
    <header className="min-h-mobile-header border-border bg-surface lg:min-h-header sticky top-0 z-20 flex items-center gap-2 border-b px-3 sm:px-6 lg:px-0">
      <div className="flex flex-1 items-center lg:hidden">
        <BrandMark />
      </div>
      <div className="hidden w-full lg:block">
        <Breadcrumb />
      </div>
      <span className="type-caption text-muted shrink-0 font-medium whitespace-nowrap lg:absolute lg:top-[5px] lg:right-[18px]">
        made by. 이서윤
      </span>
      <MobileDrawer />
    </header>
  );
}
