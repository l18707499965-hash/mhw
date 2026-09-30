import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { BRAND, getSiteOrigin } from '@/lib/site';
import { JsonLd } from './json-ld';

type Crumb = {
  path: string;
  label: string;
};

/** 语义化面包屑，同时输出 BreadcrumbList 结构化数据 */
export function Breadcrumb({ items }: { items: Crumb[] }) {
  const crumbs: Crumb[] = [{ path: '/', label: '首页' }, ...items];
  const origin = getSiteOrigin();

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: `${origin}${crumb.path === '/' ? '' : crumb.path}`,
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <nav aria-label="面包屑" className="text-sm">
        <ol className="flex flex-wrap items-center gap-1.5 text-muted-foreground">
          {crumbs.map((crumb, index) => {
            const isLast = index === crumbs.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-1.5">
                {index > 0 ? <ChevronRight className="size-3.5" /> : null}
                {isLast ? (
                  <span
                    className="font-medium text-[#d6336c]"
                    aria-current="page"
                  >
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.path}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#d6336c]"
                  >
                    {index === 0 ? (
                      <Home className="size-3.5" aria-hidden="true" />
                    ) : null}
                    {crumb.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
