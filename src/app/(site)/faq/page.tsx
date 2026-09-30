import type { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Breadcrumb } from '@/components/seo/breadcrumb';
import { DownloadButton } from '@/components/site/download-button';
import { JsonLd } from '@/components/seo/json-ld';
import { SEO_PAGES } from '@/lib/site';

const page = SEO_PAGES.find((p) => p.path === '/faq');

export const metadata: Metadata = {
  title: page?.title,
  description: page?.description,
  keywords: page?.keywords,
  alternates: { canonical: '/faq' },
};

type Faq = { question: string; answer: string };

const faqGroups: { group: string; items: Faq[] }[] = [
  {
    group: '下载与安装',
    items: [
      {
        question: '漫画屋APP在哪里下载？',
        answer:
          '在漫画屋官方网站点击「免费获取下载地址」按钮，即可获得安卓版 APK 安装包的官方下载链接，通过手机浏览器打开即可下载。',
      },
      {
        question: '漫画屋支持苹果 iPhone（iOS）吗？',
        answer:
          '目前漫画屋提供 Android 安卓版安装包，安卓手机与平板均可安装使用。iOS 版本请持续关注官网后续公告。',
      },
      {
        question: '安装时提示“禁止安装未知来源应用”怎么办？',
        answer:
          '这是安卓系统的安全提示。进入手机「设置 - 安全/隐私」，开启「允许安装未知来源应用」权限后，重新点击 APK 文件即可正常安装。',
      },
      {
        question: 'APK 安装包安全吗，会不会有病毒？',
        answer:
          '漫画屋官方安装包经过安全检测，不含病毒与恶意插件。请务必通过官网获取下载地址，避免在非正规站点下载被二次打包的文件。',
      },
      {
        question: '安装失败或安装包解析错误如何处理？',
        answer:
          '请先检查手机系统是否为安卓 5.0 以上、存储空间是否充足；若仍失败，建议删除安装包后重新从官网下载最新版本再次安装。',
      },
    ],
  },
  {
    group: '使用与阅读',
    items: [
      {
        question: '漫画屋看漫画收费吗？',
        answer:
          '漫画屋完全免费，下载、安装以及站内漫画阅读均不收取任何费用，也没有隐形付费门槛。',
      },
      {
        question: '漫画多久更新一次？',
        answer:
          '站内热门连载作品每日与源站同步更新，章节上线后可在书架第一时间看到，并可开启追更提醒。',
      },
      {
        question: '漫画可以离线缓存吗？',
        answer:
          '可以。进入漫画章节后点击缓存按钮即可将章节下载到本地，缓存后在无网络环境下也能流畅阅读。',
      },
      {
        question: '如何第一时间收到漫画更新？',
        answer:
          '将喜欢的作品加入书架并允许应用通知权限，作品更新时漫画屋会自动推送追更提醒。',
      },
      {
        question: '找不到想看的漫画怎么办？',
        answer:
          '可使用搜索功能按书名、作者或关键词检索，也可以通过题材分类与各类榜单查找；书库内容持续扩充，欢迎常回来看看。',
      },
    ],
  },
];

const allFaqs = faqGroups.flatMap((g) => g.items);

export default function FaqPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd data={faqLd} />
      <Breadcrumb items={[{ path: '/faq', label: '常见问题' }]} />

      <header className="mt-6">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          常见<span className="text-[#ff5c8a]">问题解答</span>
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          汇总漫画屋下载、安装、使用过程中的高频问题。如果以下内容没有解决你的疑问，可先获取下载地址安装体验。
        </p>
      </header>

      {faqGroups.map((faqGroup) => (
        <section key={faqGroup.group} className="mt-12" aria-labelledby={faqGroup.group}>
          <h2
            id={faqGroup.group}
            className="mb-3 inline-block rounded-full bg-accent px-4 py-1 text-sm font-semibold text-accent-foreground"
          >
            {faqGroup.group}
          </h2>
          <Accordion
            type="single"
            collapsible
            className="rounded-3xl border border-border bg-card px-6 shadow-soft"
          >
            {faqGroup.items.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`${faqGroup.group}-${index}`}
              >
                <AccordionTrigger className="text-base font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="pb-5 leading-8 text-muted-foreground">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      ))}

      <section className="mt-14 rounded-[2rem] border border-border bg-white p-9 text-center shadow-soft">
        <h2 className="text-2xl font-extrabold">还有疑问？先用起来</h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          漫画屋免费、简单、好用，获取下载地址立即开始看漫画。
        </p>
        <div className="mt-7 flex justify-center">
          <DownloadButton size="large" />
        </div>
      </section>
    </div>
  );
}
