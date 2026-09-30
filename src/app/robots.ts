import { MetadataRoute } from 'next';
import { getSiteOrigin } from '@/lib/site';

/**
 * 输出 /robots.txt
 * - 允许所有搜索引擎（百度、必应、谷歌等）抓取公开页面
 * - 屏蔽 API、框架内部路径与静态资源目录
 * - 声明站点地图地址
 */
export default function robots(): MetadataRoute.Robots {
  const origin = getSiteOrigin();
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/static/'],
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
