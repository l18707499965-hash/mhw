import { MetadataRoute } from 'next';
import { SEO_PAGES, getSiteOrigin } from '@/lib/site';

/**
 * 输出 /sitemap.xml
 * 覆盖官网全部公开页面，帮助百度、必应、谷歌快速发现与抓取。
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  const lastModified = new Date();

  return SEO_PAGES.map((page) => ({
    url: `${origin}${page.path === '/' ? '' : page.path}`,
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
