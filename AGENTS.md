# 项目上下文

### 项目简介

漫画屋官网：免费漫画阅读 APP「漫画屋」的多页面官方着陆页。全站仅一个转化动作——点击「免费获取下载地址」下载 Android APK。核心诉求是 SEO（百度 / 必应 / 谷歌）。

### 版本技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI 组件**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4

## 目录结构

```
├── public/                 # 静态资源（logo.jpeg、插画、og-image.png）
├── scripts/                # 构建与启动脚本 + gen-assets.mjs（图标/OG图生成）
├── src/
│   ├── app/
│   │   ├── (site)/         # 路由组：统一挂 Header/Footer
│   │   │   ├── page.tsx        # 首页 /
│   │   │   ├── features/       # 功能特色 /features
│   │   │   ├── download/       # 下载安装 /download（转化核心页）
│   │   │   ├── faq/            # 常见问题 /faq
│   │   │   └── about/          # 关于我们 /about
│   │   ├── layout.tsx      # 根布局（全站 metadata、根级 JSON-LD、百度统计）
│   │   ├── robots.ts       # 动态生成 /robots.txt
│   │   ├── sitemap.ts      # 动态生成 /sitemap.xml
│   │   ├── icon.png / apple-icon.png / favicon.ico
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/         # site-header、site-footer
│   │   ├── seo/            # json-ld、breadcrumb
│   │   ├── site/           # download-button、section-heading、baidu-analytics
│   │   └── ui/             # Shadcn UI 组件库
│   ├── hooks/
│   └── lib/
│       ├── site.ts         # 【核心配置】品牌词/下载链接/统计ID/导航/SEO页面表
│       └── utils.ts        # cn 等通用工具
├── DESIGN.md               # 视觉设计规范
├── next.config.ts          # Next.js 配置
├── package.json            # 项目依赖管理
└── tsconfig.json           # TypeScript 配置
```

### 关键配置说明（src/lib/site.ts）

- `BRAND = 漫画屋`，`APP_DOWNLOAD_URL`（APK 直链），`BAIDU_TONGJI_ID`（百度统计 ID）
- `getSiteOrigin()`：从 `COZE_PROJECT_DOMAIN_DEFAULT` 环境变量取域名，禁止硬编码
- `NAV_ITEMS` / `SEO_PAGES`：导航与各页面 SEO 信息单一数据源，sitemap、面包屑、JSON-LD 均复用

### 变更须知

- 新增页面：先在 `NAV_ITEMS`、`SEO_PAGES` 中注册，再建路由，sitemap 会自动收录
- 全站唯一 CTA 是 `components/site/download-button.tsx`，导航栏不放按钮，勿新增其他转化按钮
- 标题品牌词通过根 layout 的 `title.template = 漫画屋_%s` 自动前置，页面只写自身标题即可
- 修改素材后可执行 `node scripts/gen-assets.mjs` 重新生成 favicon / icon / OG 图

## 包管理规范

**仅允许使用 pnpm** 作为包管理器，**严禁使用 npm 或 yarn**。
**常用命令**：
- 安装依赖：`pnpm add <package>`
- 安装开发依赖：`pnpm add -D <package>`
- 安装所有依赖：`pnpm install`
- 移除依赖：`pnpm remove <package>`

## 开发规范

### 编码规范

- 默认按 TypeScript `strict` 心智写代码；优先复用当前作用域已声明的变量、函数、类型和导入，禁止引用未声明标识符或拼错变量名。
- 禁止隐式 `any` 和 `as any`；函数参数、返回值、解构项、事件对象、`catch` 错误在使用前应有明确类型或先完成类型收窄，并清理未使用的变量和导入。

### next.config 配置规范

- 配置的路径不要写死绝对路径，必须使用 path.resolve(__dirname, ...)、import.meta.dirname 或 process.cwd() 动态拼接。

### Hydration 问题防范

1. 严禁在 JSX 渲染逻辑中直接使用 typeof window、Date.now()、Math.random() 等动态数据。**必须使用 'use client' 并配合 useEffect + useState 确保动态内容仅在客户端挂载后渲染**；同时严禁非法 HTML 嵌套（如 <p> 嵌套 <div>）。
2. **禁止使用 head 标签**，优先使用 metadata，详见文档：https://nextjs.org/docs/app/api-reference/functions/generate-metadata
   1. 三方 CSS、字体等资源可在 `globals.css` 中顶部通过 `@import` 引入或使用 next/font
   2. preload, preconnect, dns-prefetch 通过 ReactDOM 的 preload、preconnect、dns-prefetch 方法引入
   3. json-ld 可阅读 https://nextjs.org/docs/app/guides/json-ld

## UI 设计与组件规范 (UI & Styling Standards)

- 模板默认预装核心组件库 `shadcn/ui`，位于`src/components/ui/`目录下
- Next.js 项目**必须默认**采用 shadcn/ui 组件、风格和规范，**除非用户指定用其他的组件和规范。**
