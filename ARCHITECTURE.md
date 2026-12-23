# 个人主页架构说明

本文根据 [https://skk.moe/](https://skk.moe/) 的公开 HTML、CSS、RSC 载荷，以及作者公开的周边仓库整理。目标是让你按同样的产品形态自己实现一个个人主页。

原站源码是闭源的。下面凡是写「原站」的地方，都是从构建产物反推出来的；凡是写「建议实现」的地方，都是给你落地用的等价方案。请用你自己的名字、文案、项目和社交账号，不要直接搬对方的内容、头像、域名或品牌。

---

## 1. 这个站点是什么

`skk.moe` 是个人作品集 / 个人主页，博客在独立子域 `blog.skk.moe`。主页本身页面很少，核心是：

| 路由 | 作用 |
| --- | --- |
| `/` | 自我介绍、身份、GitHub 统计、社交入口 |
| `/projects/` | 项目列表 |
| `/writings/` | 文章入口，链到博客 |
| `/friends/` | 友链卡片 |
| `/privacy-policy/` | 隐私政策长文 |
| 未知路径 | 404 页 |

所有页面共用同一套壳：左侧导航 + 右侧内容区 + 滚动后出现的顶栏标题。

站点前面是 Cloudflare。静态资源走独立 CDN 域名，例如 `cdn.skk.moe`、`friends.cdn.skk.moe`、`github-profile-cards.cdn.skk.moe`。

---

## 2. 原站技术栈（从产物反推）

### 2.1 已确认

| 层 | 结论 | 证据 |
| --- | --- | --- |
| 框架 | Next.js App Router | `/_next/static/`、`app/layout-*.js`、`app/page-*.js`、`self.__next_f` RSC 载荷 |
| 渲染 | React Server Components | 大部分 HTML 在服务端生成；只有少量 Client Component 带交互 |
| 样式 | StyleX 原子 CSS | class 形如 `xh8yej3`；选择器用 `:not(#\#)` 抬高优先级，这是 StyleX 的典型输出 |
| 全局样式 | CSS Reset + CSS 变量主题 | `fb6a1df4729ecaf7.css` 含 `:root` 色板和 `prefers-color-scheme: dark` |
| Markdown 样式 | `markdown.css` + CSS Modules | 隐私政策页加载 `markdown-body` 和 `message_markdown-body__*` |
| 路由形态 | 尾斜杠 | `/projects/`、`/writings/`、`/friends/` |
| SEO | Metadata API + JSON-LD | title、canonical、OG、Twitter Card、`application/ld+json` |
| 主题 | 跟随系统深浅色 | `theme-color` 分别为 `#fffff` / `#111827` |
| 托管 | Cloudflare | 响应头 `Server: cloudflare` |

RSC 载荷里能直接看到这些组件名：

- `ViewTransitions`
- `SidebarActiveProvider`
- `LanguageProvider`
- `CurrentYear`
- `Link`

首页 HTML 还会预加载：

- `https://github-profile-cards.cdn.skk.moe/github-stats.json`
- `https://friends.cdn.skk.moe/links.json`

### 2.2 合理推断，但未看到源码

- 原站作者公开写过：博客从 Hexo 迁到 Next.js，再迁到 App Router；样式从 style9 迁到 StyleX；用自己的 `stylex-webpack` 接 Next.js。个人主页的 class 输出与 StyleX 一致，所以主页很大概率也是同一套。
- `LanguageProvider` 说明布局里预留了语言上下文。当前首页文案是英文。
- `ViewTransitions` 说明路由切换可能启用了 View Transitions。
- `/writings/` 与 `/friends/` 的完整 HTML 这次被 Cloudflare 拦截，页面内部结构按导航职责和公开数据接口推断。

### 2.3 不要误判的东西

你贴出来的 HTML 里有：

- `data-immersive-translate-page-theme="dark"`
- `body ng-version="22.0.7"`
- `#immersive-translate-popup`

这些来自浏览器扩展，不是站点本身。原站是 React / Next.js，不是 Angular。

---

## 3. 建议你采用的实现栈

原站把 StyleX 接到 Next.js 上，需要额外 webpack 插件，学习成本高。你要自己完成时，用下面这套即可做出同样的页面结构和交互：

| 用途 | 建议 |
| --- | --- |
| 框架 | Next.js App Router + TypeScript |
| 样式 | CSS Modules，或 Tailwind。先把布局做对，再追求原子 CSS |
| 主题 | CSS 变量 + `prefers-color-scheme` |
| 内容 | `src/data/*.ts` 或 Markdown / YAML |
| 友链 | 本地 JSON；以后再拆成独立构建任务 |
| GitHub 统计 | 构建时写入 JSON，或运行时 fetch 公开 JSON |
| 部署 | Vercel、Cloudflare Pages，或任意 Node 托管 |

原则：先复刻信息架构和布局，再补动画、CDN、自动统计。

---

## 4. 总体架构

```text
浏览器
  │
  ▼
Cloudflare / 托管平台
  │
  ▼
Next.js App Router
  ├─ Root Layout
  │    ├─ 主题变量、Metadata、JSON-LD
  │    ├─ Sidebar（导航 + 外链 + 页脚）
  │    ├─ 移动端遮罩与抽屉
  │    └─ 内容区
  │         ├─ Sticky Titlebar（滚动后显示当前页标题）
  │         └─ 当前路由页面
  │
  ├─ /                 首页各 Section
  ├─ /projects/        项目卡片列表
  ├─ /writings/        文章列表，链到博客
  ├─ /friends/         友链卡片
  └─ /privacy-policy/  Markdown 长文

外部数据（可后做）
  ├─ github-stats.json
  ├─ friends/links.json
  └─ 博客 RSS / Atom
```

请求路径：

1. 用户打开某个路由。
2. Root Layout 输出侧栏和内容壳。
3. 页面组件读取本地数据，或在服务端 / 客户端拉取 JSON。
4. 浏览器 hydrate 少量 Client Component：侧栏开关、当前导航高亮、页脚年份、GitHub 数字刷新。

---

## 5. 推荐目录

```text
blog/
├─ ARCHITECTURE.md
├─ package.json
├─ next.config.ts
├─ tsconfig.json
├─ public/
│  ├─ favicon.ico
│  ├─ avatar.png
│  └─ og.png
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx
│  │  ├─ page.tsx
│  │  ├─ globals.css
│  │  ├─ not-found.tsx
│  │  ├─ projects/page.tsx
│  │  ├─ writings/page.tsx
│  │  ├─ friends/page.tsx
│  │  └─ privacy-policy/page.tsx
│  ├─ components/
│  │  ├─ layout/
│  │  │  ├─ AppShell.tsx
│  │  │  ├─ Sidebar.tsx
│  │  │  ├─ SidebarToggle.tsx
│  │  │  ├─ Titlebar.tsx
│  │  │  └─ Footer.tsx
│  │  ├─ home/
│  │  │  ├─ Hero.tsx
│  │  │  ├─ Identity.tsx
│  │  │  ├─ AboutMe.tsx
│  │  │  ├─ GithubStats.tsx
│  │  │  └─ SocialGrid.tsx
│  │  ├─ projects/ProjectList.tsx
│  │  ├─ writings/WritingList.tsx
│  │  ├─ friends/FriendGrid.tsx
│  │  └─ ui/
│  │     ├─ Icon.tsx
│  │     ├─ ButtonLink.tsx
│  │     ├─ ExternalLink.tsx
│  │     └─ Section.tsx
│  ├─ data/
│  │  ├─ site.ts
│  │  ├─ nav.ts
│  │  ├─ socials.ts
│  │  ├─ projects.ts
│  │  ├─ writings.ts
│  │  └─ friends.json
│  ├─ lib/
│  │  ├─ github-stats.ts
│  │  └─ metadata.ts
│  └─ styles/
│     └─ tokens.css
└─ content/
   └─ privacy-policy.md
```

数据全部集中在 `src/data/`。页面只负责排版，不把姓名、链接、项目写死在 JSX 里。

---

## 6. 布局结构

原站桌面端是左右分栏，移动端侧栏收成抽屉。

```text
┌────────────┬──────────────────────────────────┐
│ Sidebar    │ Titlebar（滚动后出现当前页名）     │
│            ├──────────────────────────────────┤
│ 站点名     │                                  │
│ Home       │  页面内容，最大宽度约 768px       │
│ Projects   │                                  │
│ Writings   │                                  │
│ Friends    │                                  │
│ Privacy    │                                  │
│            │                                  │
│ Online     │                                  │
│ GitHub ↗   │                                  │
│ ...        │                                  │
│            │                                  │
│ © 年份     │                                  │
└────────────┴──────────────────────────────────┘
```

### 6.1 断点

从原站 CSS 可以读出这些宽度：

| 宽度 | 行为 |
| --- | --- |
| `< 640px` | 侧栏宽约 75%，默认 `translateX(-100%)` 藏到左侧 |
| `640px–767px` | 侧栏宽约 50% |
| `768px–1023px` | 侧栏宽约 33.33%；内容区变成 12 列网格 |
| `1024px–1535px` | 侧栏固定 224px，汉堡按钮隐藏 |
| `≥ 1536px` | 侧栏固定 288px |

内容区：

- 最大宽度约 `768px`
- 水平居中
- 顶部留出 Titlebar 高度
- 首页每个 Section 在桌面端是「左标题 + 右正文」的 12 列网格：标题占 2 列，正文占 10 列

### 6.2 Root Layout 职责

`src/app/layout.tsx` 负责：

1. `<html lang="zh-CN">` 或你的默认语言
2. 全局 CSS、主题变量
3. 默认 Metadata
4. `AppShell`：侧栏、遮罩、内容区
5. JSON-LD

页面组件只渲染自己的内容，不要每个页面再写一遍侧栏。

### 6.3 必须做成 Client Component 的部分

| 组件 | 原因 |
| --- | --- |
| `SidebarToggle` | 点击开关抽屉 |
| `SidebarActiveProvider` / 导航高亮 | 读取当前 pathname |
| `Titlebar` | 监听滚动，切换标题显隐和背景 |
| `CurrentYear` | 页脚年份跟当前年走，避免静态构建过期 |
| `GithubStats` | 可选：客户端再拉一次最新统计 |

其余组件尽量保持 Server Component。

### 6.4 侧栏交互

移动端：

1. 点汉堡按钮打开侧栏。
2. 侧栏从左侧滑入，`transform` 过渡约 `0.2s`。
3. 背后出现半透明遮罩 `--overlay`。
4. 点遮罩、点导航项、或按 Escape 关闭。
5. 打开时锁住 `body` 滚动。

桌面端：

- 侧栏始终可见
- 汉堡按钮 `display: none`
- 当前页导航项使用更深背景和更高对比文字

外链导航项右侧放一个「跳出」箭头，并加：

```html
target="_blank" rel="noopener noreferrer nofollow external"
```

### 6.5 Titlebar

原站首页 Titlebar 初始几乎透明：

- 背景 `rgba(26, 36, 40, 0)`
- 无阴影
- 标题 `Home` 初始 `opacity: 0` 且向下偏移

滚动后应变为：

- 半透明背景 + `backdrop-filter: blur(8px)`
- 轻微阴影
- 当前页标题淡入

左侧在移动端保留汉堡按钮。

---

## 7. 页面设计

### 7.1 首页 `/`

四个区块，顺序固定：

1. **Hero**
   - `Hello, I'm {Name}`
   - 可选音标
   - 一行身份：`Front-end Developer / ...`
   - 两个按钮：Blog、GitHub
   - 名字上有高亮底和扫光动画

2. **I am**
   - 若干条身份陈述
   - 关键词做成带下划线动画的外链

3. **About Me**
   - 一段自我介绍
   - GitHub 统计句：PR 数、仓库数、合并数、followers、stars
   - 一段生活兴趣

4. **Find Me At**
   - 社交网格
   - 移动端 2 列，平板 3 列，桌面 4 列
   - 每项：图标 + 大写名称
   - hover 时文字和图标变成品牌色，底部出现品牌色条

GitHub 统计要有降级：

- 先渲染一组保底数字，例如 `1450+`
- JSON 到达后再替换成精确值
- 请求失败时继续显示保底数字

原站 JSON 形状：

```json
{
  "totalPRs": 1476,
  "totalMergedPRs": 1214,
  "followers": 4353,
  "totalCommits": 67154,
  "totalIssues": 550,
  "totalStars": 14860,
  "totalForks": 1330,
  "contributedTo": 94
}
```

首页实际用到的是：`totalPRs`、`contributedTo`、`totalMergedPRs`、`followers`、`totalStars`。

### 7.2 项目页 `/projects/`

- 页标题 + 一句说明
- 项目卡片或列表
- 每项至少包含：名称、一句话介绍、链接
- 数据放 `src/data/projects.ts`

建议字段：

```ts
export type Project = {
  name: string;
  description: string;
  href: string;
  tags?: string[];
};
```

### 7.3 文章页 `/writings/`

原站把博客放在独立子域。个人主页的 Writings 更适合做「文章索引」，点击后进入博客，而不是在主页里重做一套博客系统。

第一期可以：

- 手工维护 `src/data/writings.ts`
- 或构建时读取博客 `atom.xml` / `rss.xml`

每项至少包含：标题、日期、摘要、链接。

### 7.4 友链页 `/friends/`

原站友链数据不写在主页仓库里，而是独立流水线：

```text
SukkaW/Friends
  src/links.yml
  src/img/*
        │
        ▼
  GitHub Actions 每日构建
        │
        ▼
  Cloudflare Pages: friends.cdn.skk.moe
        ├─ links.json
        └─ 头像文件
        │
        ▼
  skk.moe/friends/ 读取 JSON 渲染卡片
```

公开的 `links.json` 形状：

```json
{
  "站点名": {
    "img": "example.com.png",
    "url": "https://example.com/",
    "text": "一句介绍",
    "alive": false
  }
}
```

`alive` 由构建脚本探测站点是否可访问。你第一期可以全部当作可访问，先把卡片做出来。

建议卡片字段：头像、站点名、简介、链接。失效站点可以降低透明度，或单独分组。

### 7.5 隐私政策 `/privacy-policy/`

- Markdown 长文
- 使用 `markdown-body` 一类排版
- 可用提示块区分「普通说明 / 需注意 / 对用户不利」
- 内容放 `content/privacy-policy.md`

### 7.6 404

原站 404 仍套在同一布局里，内容是：

- 图标
- `What are you looking for?`
- 一句说明
- 回到首页的按钮

在 App Router 里对应 `src/app/not-found.tsx`。

---

## 8. 数据层

把「站点配置」和「页面内容」分开。

### 8.1 `src/data/site.ts`

```ts
export const site = {
  name: "Your Name",
  title: "Your Name (@yourid)",
  description: "一句话介绍",
  url: "https://example.com",
  blogUrl: "https://blog.example.com",
  locale: "zh-CN",
  since: 2024,
  avatar: "/avatar.png",
  ogImage: "/og.png",
};
```

### 8.2 导航

内链和外链分成两组：

```ts
export const primaryNav = [
  { href: "/", label: "Home" },
  { href: "/projects/", label: "Projects" },
  { href: "/writings/", label: "Writings" },
  { href: "/friends/", label: "Friends" },
  { href: "/privacy-policy/", label: "Privacy Policy" },
];

export const onlineNav = [
  { href: "https://github.com/yourid", label: "GitHub", external: true },
];
```

侧栏和首页社交区可以共用 `socials.ts`，但展示字段不同：侧栏要图标和跳出箭头，首页要品牌色。

### 8.3 内容更新方式

| 内容 | 第一期 | 后期 |
| --- | --- | --- |
| 自我介绍、项目 | 改 TypeScript 数据文件 | 可改 Markdown |
| 文章列表 | 手工维护或读 RSS | 与博客仓库同步 |
| 友链 | 本地 JSON | 独立仓库 + CI 生成 JSON |
| GitHub 统计 | 写死保底数字 | 定时任务生成 JSON |

---

## 9. 样式系统

### 9.1 主题变量

原站用 CSS 变量做深浅色，并跟随系统，没有单独的主题开关。建议你也先这样做。

浅色关键值：

```css
:root {
  color-scheme: light;
  --bg: #fff;
  --t-1: #000;
  --t-2: #6b7280;
  --t-3: #374151;
  --t-s: #1f2937;
  --b-1: #f8fafc;
  --b-3: #f3f4f6;
  --border: #eeeff2;
  --active: #2563eb;
  --overlay: rgba(0, 0, 0, 0.2);
  --mark: #dbeafe;
}
```

深色在 `@media (prefers-color-scheme: dark)` 里覆盖同一组变量，背景改为 `#111827`。

组件里只使用变量，不要写死黑白。

### 9.2 视觉特征

做的时候抓住这些，页面就会接近原站气质：

- 系统字体栈，无衬线
- 侧栏浅底、右边框
- 内容区留白大
- Section 标题小写风格、桌面端右对齐
- 链接默认继承颜色，hover 才强调
- 圆角大约 `6px`
- 按钮是细边框，不是大色块
- 社交项 hover 出现品牌色

### 9.3 动画

首页有两处值得做：

1. 名字高亮底的扫光
2. 正文链接 hover 时下划线从左到右展开

其余交互用短过渡即可，大约 `0.1s–0.2s`。

### 9.4 原站 StyleX 不必第一期就上

StyleX 的收益是原子 CSS、构建期抽离、运行时几乎为零。代价是 Next.js 集成复杂。你先用 CSS Modules 把布局、主题、响应式做完；如果以后真的在意 CSS 体积，再评估 StyleX、Panda CSS 或 Tailwind。

---

## 10. SEO 与元数据

每个页面导出自己的 `metadata`。Root Layout 提供默认值，页面覆盖 title 和 description。

首页至少包含：

- `title`
- `description`
- `canonical`
- Open Graph：title、description、url、image、宽高
- Twitter Card：`summary_large_image`
- favicon 多尺寸
- `theme-color` 跟随深浅色
- JSON-LD `WebSite` + `Person` + `sameAs`

JSON-LD 的 `sameAs` 放你的公开主页链接即可。

`next.config.ts` 建议打开尾斜杠，与原站 URL 形态一致：

```ts
const nextConfig = {
  trailingSlash: true,
};
```

---

## 11. 组件拆分

```text
RootLayout
└─ AppShell
   ├─ Overlay
   ├─ Sidebar
   │  ├─ SidebarHeader（站点名 + 移动端开关）
   │  ├─ PrimaryNav
   │  ├─ OnlineNav
   │  └─ Footer（© since - CurrentYear）
   └─ Main
      ├─ Titlebar
      └─ Page
```

首页：

```text
HomePage
├─ Hero
├─ Section "I am"
├─ Section "About Me"
│  └─ GithubStats
└─ Section "Find Me At"
   └─ SocialGrid
```

`Section` 统一处理：

- 移动端标题在上、正文在下
- 桌面端左标题、右正文
- 区块间距

这样 Projects / Writings / Friends 也能复用同一套页头和内容宽度。

---

## 12. 实现顺序

按这个顺序做，每一步都能在浏览器里看到结果。

### 阶段 1：脚手架

- 创建 Next.js App Router + TypeScript 项目
- 加上 `trailingSlash`
- 写好 `globals.css` 和主题变量
- 确认 `pnpm dev` 能打开空白页

完成标准：本地能访问 `/`。

### 阶段 2：壳子

- 实现 `AppShell`、`Sidebar`、`Titlebar`、`Footer`
- 桌面端左右分栏
- 移动端抽屉、遮罩、滚动锁定
- 当前路由高亮

完成标准：五个路由都能点进去，刷新后侧栏高亮正确。

### 阶段 3：首页

- Hero、I am、About Me、Find Me At
- 社交链接可点
- GitHub 统计先用保底数字

完成标准：桌面和手机都能完整看完首页。

### 阶段 4：其余页面

- Projects 列表
- Writings 列表
- Friends 卡片
- Privacy Policy Markdown
- 404

完成标准：导航里每个入口都有真实内容，未知路径进入 404。

### 阶段 5：数据和 SEO

- 抽出 `site.ts`、`nav.ts`、`socials.ts`
- 补 Metadata、OG、JSON-LD、favicon
- 可选：接入 GitHub stats JSON、友链 JSON、博客 RSS

完成标准：分享链接时标题、描述、预览图正确。

### 阶段 6：打磨

- Titlebar 滚动显隐
- 名字扫光、链接下划线
- 深色模式检查
- 键盘可访问：侧栏开关、焦点顺序、Escape 关闭
- 部署

完成标准：手机和桌面都可用，深色模式对比度足够。

---

## 13. 验收清单

布局：

- [ ] 桌面端侧栏固定，内容区居中
- [ ] 手机端侧栏默认隐藏，汉堡可开关
- [ ] 当前页导航高亮
- [ ] 滚动后 Titlebar 出现当前页名

页面：

- [ ] 首页四个区块齐全
- [ ] 项目、文章、友链、隐私政策可访问
- [ ] 404 仍保留侧栏

数据：

- [ ] 姓名、链接、项目都来自数据文件
- [ ] GitHub 统计失败时仍有保底文案
- [ ] 外链带 `noopener noreferrer`

体验：

- [ ] 深浅色都可读
- [ ] 移动端无横向滚动
- [ ] 图片有宽高或固定容器，避免跳动

---

## 14. 原站周边系统（后期再做）

这些不是个人主页第一期必需，但能解释原站为什么拆了多个域名。

| 系统 | 作用 |
| --- | --- |
| `cdn.skk.moe` | 头像、favicon、OG 图 |
| `github-profile-cards.cdn.skk.moe` | 生成 GitHub 统计 JSON / 卡片 |
| `friends.cdn.skk.moe` | 友链 JSON 和头像 |
| `blog.skk.moe` | 独立博客，Next.js + Hexo CMS |
| Cloudflare | 主站和 CDN 的入口、缓存、防护 |

你自己做时，可以先全部放在同一个 Next.js 项目的 `public/` 里。等页面稳定后，再把友链和统计拆出去。

---

## 15. 参考资料

- 原站首页：https://skk.moe/
- 原站项目页：https://skk.moe/projects/
- 原站隐私政策：https://skk.moe/privacy-policy/
- 友链数据仓库：https://github.com/SukkaW/Friends
- 友链 JSON：https://friends.cdn.skk.moe/links.json
- GitHub 统计 JSON：https://github-profile-cards.cdn.skk.moe/github-stats.json
- 作者谈博客迁到 App Router：https://blog.skk.moe/post/refactor-my-blog-using-nextjs-app-router/
- StyleX 与 Next.js 插件：https://github.com/SukkaW/stylex-webpack
- Next.js App Router 文档：https://nextjs.org/docs/app

---

## 16. 你现在就可以开始的第一件事

1. 在本目录初始化 Next.js 项目。
2. 先做 `AppShell` 和五个空页面。
3. 再按第 12 节把首页四块填上。

布局壳子稳定之后，后面的页面都只是往内容区里填数据。
