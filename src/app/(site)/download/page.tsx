import type { Metadata } from 'next';
import Image from 'next/image';
import {
  CheckCircle2,
  FileWarning,
  HardDriveDownload,
  Info,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { Breadcrumb } from '@/components/seo/breadcrumb';
import { DownloadButton } from '@/components/site/download-button';
import { JsonLd } from '@/components/seo/json-ld';
import {
  APP_DOWNLOAD_URL,
  BRAND,
  COPYRIGHT_YEAR,
  SEO_PAGES,
  getSiteOrigin,
} from '@/lib/site';

const page = SEO_PAGES.find((p) => p.path === '/download');

export const metadata: Metadata = {
  title: page?.title,
  description: page?.description,
  keywords: page?.keywords,
  alternates: { canonical: '/download' },
};

const apkInfo = [
  { icon: Smartphone, label: '应用名称', value: '漫画屋' },
  { icon: HardDriveDownload, label: '安装包格式', value: 'APK（Android 安卓版）' },
  { icon: RefreshCw, label: '版本', value: '最新版（持续更新）' },
  { icon: ShieldCheck, label: '安全检测', value: '安全无毒 · 无恶意插件' },
];

const installSteps = [
  {
    title: '获取下载地址',
    desc: '点击本页「免费获取下载地址」按钮，即可获得漫画屋官方 APK 安装包下载链接。',
  },
  {
    title: '下载安装包',
    desc: '在安卓手机浏览器中打开下载地址，等待 APK 文件下载完成。',
  },
  {
    title: '允许安装来源',
    desc: '如系统提示，进入「设置 - 安全」开启「允许安装未知来源应用」权限。',
  },
  {
    title: '完成安装并打开',
    desc: '点击已下载的 APK 文件按提示安装，安装完成后即可免费看漫画。',
  },
];

const notices = [
  '漫画屋目前提供 Android 安卓版安装包，安卓 5.0 及以上系统均可安装。',
  '请通过本官网地址下载安装包，避免在不明站点下载被二次打包的文件。',
  '若安装被拦截，请在系统设置中允许浏览器安装未知来源应用后重试。',
  '应用完全免费，下载与使用过程中不收取任何费用。',
];

export default function DownloadPage() {
  const origin = getSiteOrigin();

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: '漫画屋APP是免费的吗？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '漫画屋APP完全免费，下载安装与站内漫画阅读均不收取任何费用。',
        },
      },
      {
        '@type': 'Question',
        name: '漫画屋支持什么手机系统？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '漫画屋目前提供 Android 安卓版 APK 安装包，支持安卓 5.0 及以上版本的手机与平板设备。',
        },
      },
      {
        '@type': 'Question',
        name: '从哪里下载漫画屋最安全？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '建议通过漫画屋官方网站获取下载地址，官方安装包经过安全检测，避免第三方站点二次打包带来的风险。',
        },
      },
    ],
  };

  const softwareAppLd = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: BRAND,
    operatingSystem: 'Android',
    applicationCategory: 'EntertainmentApplication',
    url: `${origin}/download`,
    downloadUrl: APP_DOWNLOAD_URL,
    inLanguage: 'zh-CN',
    isFree: true,
    image: `${origin}/og-image.png`,
    copyrightYear: COPYRIGHT_YEAR,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd data={[faqLd, softwareAppLd]} />
      <Breadcrumb items={[{ path: '/download', label: '下载安装' }]} />

      {/* 下载主卡 */}
      <section className="mt-8 overflow-hidden rounded-[2rem] border border-border bg-white shadow-soft-lg">
        <div className="grid md:grid-cols-5">
          <div className="bg-gradient-to-br from-[#ffe4ec] to-[#ffd0de] p-8 md:col-span-2 md:p-10">
            <Image
              src="/logo.jpeg"
              alt="漫画屋APP图标"
              width={128}
              height={128}
              className="rounded-3xl border-4 border-white object-cover shadow-soft"
            />
            <h1 className="mt-6 text-3xl font-extrabold">
              漫画屋安卓版下载
            </h1>
            <p className="mt-3 leading-7 text-muted-foreground">
              官方 APK 安装包，安全免费，海量高清漫画随心看。
            </p>
            <div className="mt-8">
              <DownloadButton size="large" />
            </div>
            <p className="mt-4 break-all text-xs leading-5 text-muted-foreground">
              下载地址：{APP_DOWNLOAD_URL}
            </p>
          </div>

          <div className="p-8 md:col-span-3 md:p-10">
            <h2 className="text-xl font-bold">安装包信息</h2>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {apkInfo.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 rounded-2xl bg-background p-4"
                >
                  <item.icon className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold">
                      {item.value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            <ul className="mt-7 space-y-2.5">
              {[
                '数万部免费漫画，每日持续更新',
                '高清全彩画质，支持离线缓存',
                '纯净阅读界面，智能追更提醒',
              ].map((text) => (
                <li key={text} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="size-4.5 shrink-0 text-primary" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 安装步骤 */}
      <section className="mt-16" aria-labelledby="install-steps">
        <h2 id="install-steps" className="text-2xl font-extrabold sm:text-3xl">
          如何安装漫画屋
        </h2>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {installSteps.map((item, index) => (
            <li
              key={item.title}
              className="rounded-3xl border border-border bg-card p-6 shadow-soft"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-4 text-base font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {item.desc}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 下载须知 */}
      <section className="mt-16 rounded-[2rem] border border-border bg-white p-8 shadow-soft sm:p-10">
        <h2 className="flex items-center gap-2 text-xl font-extrabold">
          <Info className="size-5 text-primary" />
          下载安装须知
        </h2>
        <ul className="mt-6 space-y-3.5">
          {notices.map((text) => (
            <li key={text} className="flex items-start gap-2.5 text-sm leading-7">
              <FileWarning className="mt-1 size-4.5 shrink-0 text-primary" />
              <span className="text-muted-foreground">{text}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
