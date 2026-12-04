/**
 * 漫画屋官网全局站点配置
 * 所有环境相关信息均从环境变量读取，禁止硬编码域名。
 */

export const BRAND = '漫画屋';

/** Android APK 官方下载直链 */
export const APP_DOWNLOAD_URL =
  'https://bos.liao-hai.chat/manhua/%e6%bc%ab%e7%94%bb%e5%b1%8b.apk';

/** 百度统计站点 ID */
export const BAIDU_TONGJI_ID = '0b2732e1693e154e3aa6e31d51c46b5f';

/** OG 分享图 */
export const OG_IMAGE_PATH = '/og-image.png';

/**
 * 站点对外根地址（不含末尾斜杠）。
 * 优先使用平台注入的 COZE_PROJECT_DOMAIN_DEFAULT，便于在任意预览域名下生成正确的绝对链接。
 */
export function getSiteOrigin(): string {
  const raw =
    process.env.COZE_PROJECT_DOMAIN_DEFAULT ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    '';
  if (!raw) return 'https://www.manhuwu.example';
  const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProto.replace(/\/+$/, '');
}

export type NavItem = {
  path: string;
  label: string;
};

/** 全站导航（顺序即站点地图顺序） */
export const NAV_ITEMS: NavItem[] = [
  { path: '/', label: '首页' },
  { path: '/features', label: '功能特色' },
  { path: '/download', label: '下载安装' },
  { path: '/faq', label: '常见问题' },
  { path: '/about', label: '关于我们' },
];

export type SeoPage = {
  path: string;
  label: string;
  /** 页面原有基础标题（品牌词通过 metadata template 自动前置） */
  title: string;
  description: string;
  keywords: string[];
  changeFrequency: 'daily' | 'weekly' | 'monthly';
  priority: number;
};

/** 多页面 SEO 信息（供 sitemap、面包屑、结构化数据复用） */
export const SEO_PAGES: SeoPage[] = [
  {
    path: '/',
    label: '首页',
    title: '免费漫画阅读APP官网_海量韩漫日漫漫画大全在线看',
    description:
      '漫画屋是一款免费漫画阅读APP，汇聚海量韩国漫画、日本漫画、国产漫画资源，题材涵盖恋爱、校园、玄幻、热血、霸总等，每日更新、高清画质、支持离线缓存，手机看漫画就上漫画屋。',
    keywords: [
      '漫画屋',
      '漫画屋app',
      '免费漫画',
      '免费漫画app',
      '韩漫',
      '日漫',
      '漫画大全',
      '在线漫画',
      '漫画软件',
      '看漫画的app',
    ],
    changeFrequency: 'daily',
    priority: 1,
  },
  {
    path: '/features',
    label: '功能特色',
    title: 'APP功能特色_免费看漫画软件核心功能介绍',
    description:
      '漫画屋APP具备海量正版风格漫画库、每日实时更新、高清全彩画质、智能追更提醒、离线缓存、个性化推荐等核心功能，为漫迷提供流畅、舒适的免费漫画阅读体验。',
    keywords: [
      '漫画屋',
      '漫画屋功能',
      '漫画软件功能',
      '离线漫画',
      '漫画追更',
      '高清漫画',
      '免费看漫画',
    ],
    changeFrequency: 'weekly',
    priority: 0.9,
  },
  {
    path: '/download',
    label: '下载安装',
    title: 'APP官方下载_安卓版免费安装包下载地址',
    description:
      '漫画屋安卓版官方下载页面，提供漫画屋APK最新版本免费下载安装包地址，安全无毒、安装简单，立即获取下载地址，随时随地免费看海量韩漫日漫。',
    keywords: [
      '漫画屋',
      '漫画屋下载',
      '漫画屋app下载',
      '漫画屋apk',
      '漫画软件下载',
      '安卓漫画app',
      '免费漫画下载',
    ],
    changeFrequency: 'daily',
    priority: 0.95,
  },
  {
    path: '/faq',
    label: '常见问题',
    title: '常见问题_下载安装与使用帮助解答',
    description:
      '漫画屋常见问题解答中心，汇总漫画屋APP下载、安装、更新、缓存、账号使用等高频问题，帮助你快速解决使用漫画屋看漫画过程中遇到的各种疑问。',
    keywords: [
      '漫画屋',
      '漫画屋常见问题',
      '漫画屋帮助中心',
      '漫画屋安装不了怎么办',
      '漫画怎么缓存',
    ],
    changeFrequency: 'weekly',
    priority: 0.7,
  },
  {
    path: '/about',
    label: '关于我们',
    title: '关于我们_团队介绍与品牌故事',
    description:
      '了解漫画屋品牌故事与产品理念。漫画屋致力于为亿万漫迷打造资源全、更新快、体验佳的免费漫画阅读平台，让好漫画触手可及。',
    keywords: ['漫画屋', '漫画屋官网', '关于漫画屋', '漫画屋团队'],
    changeFrequency: 'monthly',
    priority: 0.6,
  },
];

/** 页脚版权年份 */
export const COPYRIGHT_YEAR = 2025;
