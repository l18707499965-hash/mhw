import type { Metadata } from 'next';
import Image from 'next/image';
import { HeartHandshake, Rocket, Target } from 'lucide-react';
import { Breadcrumb } from '@/components/seo/breadcrumb';
import { DownloadButton } from '@/components/site/download-button';
import { JsonLd } from '@/components/seo/json-ld';
import { BRAND, SEO_PAGES, getSiteOrigin } from '@/lib/site';

const page = SEO_PAGES.find((p) => p.path === '/about');

export const metadata: Metadata = {
  title: page?.title,
  description: page?.description,
  keywords: page?.keywords,
  alternates: { canonical: '/about' },
};

const values = [
  {
    icon: Target,
    title: '资源全',
    desc: '持续接入优质漫画内容，让每一种题材偏好都能被满足。',
  },
  {
    icon: Rocket,
    title: '更新快',
    desc: '同步源站更新节奏，追更不等待，热漫第一时间看。',
  },
  {
    icon: HeartHandshake,
    title: '体验佳',
    desc: '坚持清爽界面与流畅性能，把阅读的快乐还给读者。',
  },
];

export default function AboutPage() {
  const origin = getSiteOrigin();
  const aboutLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `关于${BRAND}`,
    url: `${origin}/about`,
    inLanguage: 'zh-CN',
    isPartOf: { '@type': 'WebSite', name: BRAND, url: origin },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <JsonLd data={aboutLd} />
      <Breadcrumb items={[{ path: '/about', label: '关于我们' }]} />

      <header className="mt-8 grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            关于<span className="text-[#ff5c8a]">漫画屋</span>
          </h1>
          <p className="mt-6 text-lg leading-9 text-muted-foreground">
            漫画屋是一款面向亿万漫迷的免费漫画阅读应用。我们相信，好故事不该被门槛阻挡——无论你喜欢甜虐交织的韩漫、热血经典的日漫，还是正在崛起的国漫精品，都能在漫画屋找到属于你的那一格画面。
          </p>
        </div>
        <Image
          src="/manga-stack.jpeg"
          alt="漫画屋品牌插画"
          width={520}
          height={520}
          className="w-full rounded-[2rem] border-4 border-white object-cover shadow-soft-lg"
        />
      </header>

      {/* 品牌理念 */}
      <section className="mt-16 rounded-[2rem] bg-white p-9 shadow-soft sm:p-12">
        <h2 className="text-2xl font-extrabold sm:text-3xl">我们的理念</h2>
        <p className="mt-5 leading-9 text-muted-foreground">
          漫画不只是消遣，更是一扇通往无数世界的门。漫画屋希望用技术连接内容与读者：通过智能搜索、个性推荐、离线缓存和流畅阅读器，让每一位用户在任何时间、任何地点，都能方便地与喜欢的漫画相遇。我们也呼吁所有用户支持正版、尊重创作者劳动，在法律允许的范围内合理使用网络资源。
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {values.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-border bg-background p-7 text-center"
            >
              <span className="mx-auto inline-flex size-12 items-center justify-center rounded-2xl bg-primary text-white">
                <item.icon className="size-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 数据承诺 */}
      <section className="mt-12 grid gap-4 sm:grid-cols-3">
        {[
          { num: '数万部', label: '漫画作品持续收录' },
          { num: '每日', label: '连载更新不停歇' },
          { num: '0 元', label: '全站阅读免费' },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-3xl border border-border bg-gradient-to-br from-[#ffe4ec] to-white p-8 text-center shadow-soft"
          >
            <p className="text-3xl font-extrabold text-[#d6336c]">{item.num}</p>
            <p className="mt-2 text-sm text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </section>

      <section className="mt-14 text-center">
        <h2 className="text-2xl font-extrabold">加入漫画屋，一起看好漫</h2>
        <div className="mt-7 flex justify-center">
          <DownloadButton size="large" />
        </div>
      </section>
    </div>
  );
}
