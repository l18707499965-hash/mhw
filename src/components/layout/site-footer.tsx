import Image from 'next/image';
import Link from 'next/link';
import { BRAND, COPYRIGHT_YEAR, NAV_ITEMS } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-gradient-to-br from-[#d6336c] to-[#b02658] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/logo.jpeg"
                alt={`${BRAND}logo`}
                width={40}
                height={40}
                className="rounded-lg bg-white/10 object-cover"
              />
              <span className="text-xl font-extrabold">{BRAND}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-7 text-white/75">
              免费漫画阅读APP，海量韩漫、日漫、国产漫画每日更新，高清画质、离线缓存，让好漫画触手可及。
            </p>
          </div>

          <nav aria-label="页脚导航">
            <h3 className="text-sm font-bold tracking-wide text-white/90">
              快速导航
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-bold tracking-wide text-white/90">
              温馨提示
            </h3>
            <p className="mt-4 text-sm leading-7 text-white/75">
              漫画屋内容仅供个人学习交流使用，请在下载后24小时内删除。请支持正版漫画，关注版权方合法权益。
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row">
          <p>
            © {COPYRIGHT_YEAR} {BRAND} 官方网站 版权所有
          </p>
          <p>免费漫画 · 每日更新 · 安全下载</p>
        </div>
      </div>
    </footer>
  );
}
