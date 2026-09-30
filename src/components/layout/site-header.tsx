'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_ITEMS } from '@/lib/site';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (path: string): boolean =>
    path === '/' ? pathname === '/' : pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label={`${BRAND}官网首页`}
        >
          <Image
            src="/logo.jpeg"
            alt={`${BRAND}logo`}
            width={36}
            height={36}
            priority
            className="rounded-lg object-cover"
          />
          <span className="text-xl font-extrabold tracking-tight text-[#d6336c]">
            {BRAND}
          </span>
        </Link>

        {/* 桌面端导航 */}
        <nav aria-label="主导航" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              aria-current={isActive(item.path) ? 'page' : undefined}
              className={cn(
                'relative rounded-full px-4 py-2 text-sm font-medium transition-colors',
                isActive(item.path)
                  ? 'text-[#d6336c]'
                  : 'text-foreground/70 hover:bg-accent/60 hover:text-[#d6336c]',
              )}
            >
              {item.label}
              {isActive(item.path) ? (
                <span className="absolute inset-x-4 -bottom-[1px] h-0.5 rounded-full bg-primary" />
              ) : null}
            </Link>
          ))}
        </nav>

        {/* 移动端菜单按钮 */}
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-full text-foreground hover:bg-accent/60 md:hidden"
          aria-label={open ? '关闭导航菜单' : '打开导航菜单'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* 移动端折叠导航 */}
      {open ? (
        <nav
          aria-label="移动端导航"
          className="border-t border-primary/10 bg-white px-4 pb-4 pt-2 md:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setOpen(false)}
              aria-current={isActive(item.path) ? 'page' : undefined}
              className={cn(
                'block rounded-xl px-4 py-3 text-base font-medium',
                isActive(item.path)
                  ? 'bg-accent text-[#d6336c]'
                  : 'text-foreground/80 hover:bg-accent/60',
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
