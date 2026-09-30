import type { Metadata } from 'next';
import {
  BellRing,
  BookMarked,
  Eye,
  History,
  ImageOff,
  Layers,
  Library,
  MoonStar,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  WifiOff,
  Zap,
} from 'lucide-react';
import { Breadcrumb } from '@/components/seo/breadcrumb';
import { DownloadButton } from '@/components/site/download-button';
import { SectionHeading } from '@/components/site/section-heading';
import { SEO_PAGES } from '@/lib/site';

const page = SEO_PAGES.find((p) => p.path === '/features');

export const metadata: Metadata = {
  title: page?.title,
  description: page?.description,
  keywords: page?.keywords,
  alternates: { canonical: '/features' },
};

const detailFeatures = [
  {
    icon: Library,
    title: '海量漫画书库',
    desc: '收录韩漫、日漫、国产漫画数万部，恋爱、校园、玄幻、热血、霸总、古风等题材全覆盖，完结与连载作品一目了然。',
  },
  {
    icon: Zap,
    title: '每日实时更新',
    desc: '与漫画源站保持同步，热门作品章节每日更新，连载追更快人一步。',
  },
  {
    icon: Layers,
    title: '高清全彩画质',
    desc: '采用高清图源，全彩条漫清晰细腻，双指缩放依旧锐利，还原作者笔触细节。',
  },
  {
    icon: Search,
    title: '精准搜索与榜单',
    desc: '支持书名、作者、关键词搜索，搭配热搜榜、新书榜、完结榜，找漫又快又准。',
  },
  {
    icon: BellRing,
    title: '追更更新提醒',
    desc: '一键加入书架，作品更新自动推送通知，追番追漫不再错过每一话。',
  },
  {
    icon: WifiOff,
    title: '离线缓存下载',
    desc: '章节内容支持批量缓存到本地，无网络也能流畅阅读，出门通勤更省流量。',
  },
  {
    icon: SlidersHorizontal,
    title: '舒适阅读设置',
    desc: '支持条漫上下滑动与翻页模式切换，亮度、字号、翻页方向自由调节。',
  },
  {
    icon: MoonStar,
    title: '夜间护眼模式',
    desc: '内置夜间模式与护眼滤镜，暗光环境看漫画减轻眼部疲劳。',
  },
  {
    icon: History,
    title: '阅读历史记录',
    desc: '自动记录阅读进度，看过哪里自动续读，换设备也能快速找回进度。',
  },
  {
    icon: ImageOff,
    title: '纯净无广告干扰',
    desc: '阅读页干净清爽，没有弹窗与遮挡，让你专心沉浸在漫画故事里。',
  },
  {
    icon: Sparkles,
    title: '个性化推荐',
    desc: '根据阅读习惯智能推荐同类佳作，冷门宝藏漫画也能被发现。',
  },
  {
    icon: ShieldCheck,
    title: '安全放心使用',
    desc: '安装包经过安全检测，不偷跑流量、不窃取隐私，安装使用更安心。',
  },
];

const readingModes = [
  {
    icon: BookMarked,
    title: '条漫模式',
    desc: '上下滑动连续阅读，适配韩式 webtoon 条漫，刷到底不打断。',
  },
  {
    icon: Eye,
    title: '翻页模式',
    desc: '左右翻页模拟实体书阅读感，传统日漫分镜更有味道。',
  },
];

export default function FeaturesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Breadcrumb items={[{ path: '/features', label: '功能特色' }]} />

      {/* 页面头部 */}
      <header className="mt-6 max-w-3xl">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          为漫迷打造的<span className="text-[#ff5c8a]">贴心功能</span>
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          漫画屋围绕「找漫、追更、阅读、缓存」四大场景持续打磨，每一个功能都只为让你看得更爽。
        </p>
      </header>

      {/* 功能矩阵 */}
      <section className="mt-16" aria-labelledby="feature-matrix">
        <SectionHeading
          eyebrow="CORE FEATURES"
          title="十二大核心功能"
          align="left"
        />
        <div
          id="feature-matrix"
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {detailFeatures.map((item) => (
            <article
              key={item.title}
              className="group rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-soft-lg"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-accent text-[#d6336c] transition-colors group-hover:bg-primary group-hover:text-white">
                <item.icon className="size-5.5" />
              </span>
              <h2 className="mt-4 text-base font-bold">{item.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 阅读模式 */}
      <section className="mt-20" aria-labelledby="reading-modes">
        <SectionHeading
          eyebrow="READING MODE · 阅读模式"
          title="两种模式 适配所有阅读习惯"
          align="left"
        />
        <div id="reading-modes" className="mt-10 grid gap-6 md:grid-cols-2">
          {readingModes.map((item) => (
            <article
              key={item.title}
              className="flex gap-5 rounded-3xl border border-border bg-card p-8 shadow-soft"
            >
              <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
                <item.icon className="size-7" />
              </span>
              <div>
                <h2 className="text-xl font-bold">{item.title}</h2>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 底部 CTA */}
      <section className="mt-20 rounded-[2rem] border border-border bg-white p-10 text-center shadow-soft">
        <h2 className="text-2xl font-extrabold sm:text-3xl">
          功能好不好，用了才知道
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
          立即获取漫画屋下载地址，免费体验全部功能。
        </p>
        <div className="mt-8 flex justify-center">
          <DownloadButton size="large" />
        </div>
      </section>
    </div>
  );
}
