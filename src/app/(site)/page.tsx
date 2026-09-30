import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  BellRing,
  BookOpenText,
  Bookmark,
  Library,
  Layers,
  Sparkles,
  Star,
  WifiOff,
  Zap,
} from 'lucide-react';
import { DownloadButton } from '@/components/site/download-button';
import { SectionHeading } from '@/components/site/section-heading';
import { BRAND, SEO_PAGES } from '@/lib/site';

const homePage = SEO_PAGES.find((p) => p.path === '/');

export const metadata: Metadata = {
  title: homePage?.title,
  description: homePage?.description,
  keywords: homePage?.keywords,
  alternates: { canonical: '/' },
};

const features = [
  {
    icon: Library,
    title: '海量漫画资源',
    desc: '汇聚韩漫、日漫、国产漫画，恋爱、校园、玄幻、热血、霸总题材应有尽有。',
  },
  {
    icon: Zap,
    title: '每日实时更新',
    desc: '热门作品与源站同步更新，章节上线第一时间提醒，追更不再等待。',
  },
  {
    icon: Layers,
    title: '高清全彩画质',
    desc: '高清全彩条漫无损呈现，缩放清晰不模糊，还原每一处画面细节。',
  },
  {
    icon: WifiOff,
    title: '离线缓存阅读',
    desc: '喜欢的章节一键缓存，地铁、飞机、弱网环境也能畅快看漫画。',
  },
  {
    icon: BellRing,
    title: '智能追更提醒',
    desc: '收藏作品自动追更，更新即刻推送，再也不会错过任何精彩章节。',
  },
  {
    icon: Sparkles,
    title: '个性智能推荐',
    desc: '基于阅读偏好推荐你可能喜欢的作品，越用越懂你的漫画口味。',
  },
];

const categories = [
  '恋爱漫画',
  '校园漫画',
  '热血战斗',
  '玄幻奇幻',
  '霸总都市',
  '古风宫廷',
  '悬疑惊悚',
  '搞笑日常',
  '韩漫',
  '日漫',
  '少女漫',
  '少年漫',
];

const steps = [
  {
    step: '01',
    title: '获取下载地址',
    desc: '点击页面中的下载按钮，获取漫画屋安卓版官方 APK 安装包地址。',
  },
  {
    step: '02',
    title: '安装应用',
    desc: '在安卓手机上打开安装包，按照提示完成安装，安全无毒更放心。',
  },
  {
    step: '03',
    title: '免费看漫画',
    desc: '打开漫画屋搜索喜欢的作品，海量高清漫画全部免费随心阅读。',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero 首屏 ---------- */}
      <section className="relative overflow-hidden bg-dots">
        <div className="absolute -right-24 -top-24 size-80 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 size-72 rounded-full bg-accent/60 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">
              <Star className="size-4 fill-[#d6336c] text-[#d6336c]" />
              千万漫迷都在用的免费漫画APP
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl">
              免费看漫画
              <br />
              就上<span className="text-[#ff5c8a]">漫画屋</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground">
              海量韩漫、日漫、国产漫画一网打尽，每日更新、高清全彩、离线缓存。打开
              {BRAND}，随时随地开启你的漫画世界。
            </p>
            <div className="mt-9">
              <DownloadButton size="large" />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Android 安卓版 · 免费下载 · 安全无插件
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md animate-fade-in-up">
            <div className="absolute inset-0 rotate-6 rounded-[2.5rem] bg-primary/20" />
            <Image
              src="/hero-reading.jpeg"
              alt="漫画屋APP免费看漫画场景插画"
              width={560}
              height={560}
              priority
              fetchPriority="high"
              className="relative rounded-[2.5rem] border-4 border-white object-cover shadow-soft-lg"
            />
          </div>
        </div>
      </section>

      {/* ---------- 核心功能 ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="FEATURES · 功能特色"
          title="为什么漫迷都选择漫画屋"
          description="从资源数量到阅读体验，漫画屋在每个细节上都为真正的漫画爱好者打磨。"
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <article
              key={item.title}
              className="group rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-soft-lg"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-accent text-[#d6336c] transition-colors group-hover:bg-primary group-hover:text-white">
                <item.icon className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-7 text-muted-foreground">
                {item.desc}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/features"
            className="text-sm font-semibold text-[#d6336c] underline-offset-4 hover:underline"
          >
            查看全部功能介绍
          </Link>
        </div>
      </section>

      {/* ---------- 漫画题材 ---------- */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="LIBRARY · 漫画书库"
            title="热门题材 一站看全"
            description="无论你喜欢少女恋爱还是热血少年，漫画屋都能满足你的口味。"
          />
          <ul className="mt-12 flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <li
                key={cat}
                className="rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-[#b02658] transition-colors hover:border-primary hover:bg-accent"
              >
                {cat}
              </li>
            ))}
          </ul>
          <div className="mt-14 grid items-center gap-10 md:grid-cols-2">
            <Image
              src="/manga-stack.jpeg"
              alt="漫画屋海量漫画书库插画"
              width={560}
              height={560}
              loading="lazy"
              className="mx-auto w-full max-w-sm rounded-3xl object-cover shadow-soft"
            />
            <div>
              <h3 className="text-2xl font-extrabold">
                数万部作品，持续扩充中
              </h3>
              <p className="mt-4 leading-8 text-muted-foreground">
                漫画屋收录海量热门与经典漫画作品，覆盖全网主流漫画题材。书单编辑每日精选好漫上新，让你永远有得看、有得追。
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  '热门韩漫同步更新',
                  '经典日漫完结大全',
                  '国漫精品专区',
                  '新书速递与榜单推荐',
                ].map((text) => (
                  <li key={text} className="flex items-center gap-2.5">
                    <Bookmark className="size-5 shrink-0 text-primary" />
                    <span className="text-sm font-medium">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 使用步骤 ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="HOW IT WORKS · 三步开始"
          title="三步轻松看上免费漫画"
          description="无需注册门槛，获取地址、安装、阅读，一分钟搞定。"
        />
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((item) => (
            <li
              key={item.step}
              className="relative rounded-3xl border border-border bg-card p-8 shadow-soft"
            >
              <span className="text-4xl font-extrabold text-primary/25">
                {item.step}
              </span>
              <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-7 text-muted-foreground">
                {item.desc}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- 底部 CTA ---------- */}
      <section className="px-4 pb-8 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#ff5c8a] to-[#d6336c] px-6 py-16 text-center shadow-soft-lg sm:px-12">
          <div className="absolute -right-10 -top-10 size-48 rounded-full bg-white/10" />
          <div className="absolute -bottom-12 -left-8 size-56 rounded-full bg-white/10" />
          <div className="relative">
            <BookOpenText className="mx-auto size-11 text-white" />
            <h2 className="mt-5 text-3xl font-extrabold text-white sm:text-4xl">
              现在就开启免费漫画之旅
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">
              漫画屋安卓版免费下载，海量高清漫画每天更新，漫迷们都在看。
            </p>
            <div className="mt-9 flex justify-center">
              <DownloadButton
                    className="bg-white text-[#d6336c] hover:bg-white/90"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
