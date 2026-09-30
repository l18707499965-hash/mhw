import type { Metadata } from 'next';
import './globals.css';
import {
  APP_DOWNLOAD_URL,
  BAIDU_TONGJI_ID,
  BRAND,
  COPYRIGHT_YEAR,
  OG_IMAGE_PATH,
  getSiteOrigin,
} from '@/lib/site';
import { BaiduAnalytics } from '@/components/site/baidu-analytics';
import { JsonLd } from '@/components/seo/json-ld';

const siteOrigin = getSiteOrigin();
const siteDescription =
  '漫画屋是一款免费漫画阅读APP，汇聚海量韩国漫画、日本漫画、国产漫画资源，题材涵盖恋爱、校园、玄幻、热血、霸总等，每日更新、高清画质、支持离线缓存，手机看漫画就上漫画屋。';

export const metadata: Metadata = {
  // 品牌词「漫画屋」置于所有页面标题最前面，强化品牌词检索相关性
  title: {
    default: `${BRAND}_免费漫画阅读APP官网_海量韩漫日漫漫画大全在线看`,
    template: `${BRAND}_%s`,
  },
  description: siteDescription,
  keywords: [
    '漫画屋',
    '漫画屋app',
    '漫画屋官网',
    '漫画屋下载',
    '免费漫画',
    '免费漫画app',
    '韩漫',
    '日漫',
    '漫画大全',
    '在线漫画',
    '漫画软件',
    '看漫画的app',
  ],
  applicationName: BRAND,
  authors: [{ name: BRAND }],
  generator: 'Next.js',
  metadataBase: new URL(siteOrigin),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [{ url: '/favicon.ico' }, { url: '/icon.png', type: 'image/png' }],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: '漫画屋_免费漫画阅读APP官网_海量韩漫日漫随心看',
    description: siteDescription,
    url: siteOrigin,
    siteName: BRAND,
    locale: 'zh_CN',
    type: 'website',
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: '漫画屋 - 免费漫画阅读APP',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '漫画屋_免费漫画阅读APP官网',
    description: siteDescription,
    images: [OG_IMAGE_PATH],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  other: {
    // 百度站点归属验证类 meta 预留（如需可替换为真实推送 token）
    'application-name': BRAND,
  },
};

/** 全站根级结构化数据（软件应用 + 官方网站 + 品牌实体，迎合百度/必应/谷歌富媒体结果） */
function buildRootJsonLd(): object[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: BRAND,
      url: siteOrigin,
      logo: `${siteOrigin}/icon.png`,
      description: siteDescription,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: BRAND,
      url: siteOrigin,
      inLanguage: 'zh-CN',
      description: siteDescription,
      publisher: {
        '@type': 'Organization',
        name: BRAND,
        logo: { '@type': 'ImageObject', url: `${siteOrigin}/icon.png` },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      name: BRAND,
      operatingSystem: 'Android',
      applicationCategory: 'EntertainmentApplication',
      url: `${siteOrigin}/download`,
      downloadUrl: APP_DOWNLOAD_URL,
      softwareVersion: '最新版',
      inLanguage: 'zh-CN',
      isFree: true,
      description: siteDescription,
      image: `${siteOrigin}${OG_IMAGE_PATH}`,
      publisher: {
        '@type': 'Organization',
        name: BRAND,
        logo: { '@type': 'ImageObject', url: `${siteOrigin}/icon.png` },
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'CNY',
      },
      copyrightYear: COPYRIGHT_YEAR,
    },
  ];
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="bg-background text-foreground antialiased">
        <JsonLd data={buildRootJsonLd()} />
        {children}
        <BaiduAnalytics id={BAIDU_TONGJI_ID} />
      </body>
    </html>
  );
}
