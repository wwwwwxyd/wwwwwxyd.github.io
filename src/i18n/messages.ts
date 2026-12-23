import type { Locale } from "@/i18n/locale";

export type LocalizedText = Record<Locale, string>;

export const messages = {
  zh: {
    name: "wwwwwxyd",
    tagline: "研发工程师  / 后端开发者 / LLM 开发学习者",
    description: "研发工程师，主要用 Python 做后端开发，目前关注 AI。",
    blog: "博客",
    github: "GitHub",
    online: "在线",
    openNav: "打开导航",
    closeNav: "关闭导航",
    rights: "保留所有权利。",
    styleCredit: "页面风格参考",
    language: "语言",
    theme: "主题",
    light: "白天",
    dark: "黑夜",
    switchTheme: "切换主题",
    switchLanguage: "切换语言",
    nav: {
      home: "首页",
      projects: "项目",
      writings: "文章",
      friends: "分享",
      privacy: "隐私政策",
      notFound: "页面不存在",
    },
    home: {
      hello: "你好，我是",
      iAm: "我是",
      iAmBody: "Python 后端研发工程师，参与平台后端模块的设计与实现，熟悉 Python 服务端开发、RESTful API 设计、数据接入与业务流转、异步任务、缓存与数据库优化，注重接口稳定性与系统可维护性。对 AI 应用开发，LLM大模型有持续兴趣，正在学习、扩展自己的AI 能力。",
      about: "关于我",
      aboutBody: "我目前在公司工作，目标是攒到一定积蓄出发去旅游，也有可能就躺在家里每天捣鼓自己感兴趣的事情。",
      aboutStats: "目前是一名打工牛马，会在工位上面摸鱼并且对未来感到渺茫，目前在健身想练成薄肌（现在离这个距离越来越远了），我喜欢玩FPS、肉鸽和策略游戏，还喜欢看红果短剧，周末会在周边公园点一杯咖啡放空一下午。",
      findMe: "找到我",
    },
    projects: {
      title: "项目",
      lead: "我参加的项目列表",
    },
    writings: {
      title: "文章",
      lead: "我发布的文章",
    },
    friends: {
      title: "分享",
      lead: "文章、照片、游戏截图和视频。",
      all: "全部",
      article: "文章",
      photo: "照片",
      screenshot: "截图",
      video: "视频",
      empty: "还没有分享内容。",
      back: "返回分享",
    },
    privacy: {
      title: "隐私政策",
      lead: "把这里换成你自己的隐私政策。后续可以改成读取 Markdown。",
      collectTitle: "我们收集什么",
      collectBody: "当前脚手架默认不接入统计脚本。如果你以后加入分析工具，请在这里说明收集范围。",
      contactTitle: "联系方式",
      contactBody: "如需更新政策，直接改这个页面即可。",
    },
    notFound: {
      body: "这个页面不存在，或者已经被移动。",
      back: "回到首页",
    },
  },
  en: {
    name: "wwwwwxyd",
    tagline: "R&D Engineer / Backend Developer / LLM Development Learner",
    description: "R&D engineer who mainly builds backends with Python, and currently follows AI.",
    blog: "Blog",
    github: "GitHub",
    online: "Online",
    openNav: "Open navigation",
    closeNav: "Close navigation",
    rights: "All rights reserved.",
    styleCredit: "Page style inspired by ",
    language: "Language",
    theme: "Theme",
    light: "Light",
    dark: "Dark",
    switchTheme: "Switch theme",
    switchLanguage: "Switch language",
    nav: {
      home: "Home",
      projects: "Projects",
      writings: "Writings",
      friends: "Share",
      privacy: "Privacy Policy",
      notFound: "Not Found",
    },
    home: {
      hello: "Hello, I'm",
      iAm: "I am",
      iAmBody:
        "Python backend R&D engineer. I work on platform backend modules, including Python server development, RESTful API design, data ingestion and business flow, async jobs, and cache and database optimization. I care about API stability and maintainability. I have a lasting interest in AI application development and large language models, and I am currently learning and expanding my AI skills.",
      about: "About Me",
      aboutBody:
        "I currently work at a company. My goal is to save enough to travel, or maybe just stay home and tinker with things I find interesting.",
      aboutStats:
        "Right now I am grinding at a job. I slack off at my desk and feel a bit lost about the future. I am working out and hoping to get lean muscle, though I am getting farther from that lately. I like FPS, roguelike, and strategy games, and I also like watching Hongguo short dramas. On weekends I sit in a nearby park with a coffee and zone out for an afternoon.",
      findMe: "Find Me At",
    },
    projects: {
      title: "Projects",
      lead: "Projects I have worked on.",
    },
    writings: {
      title: "Writings",
      lead: "Articles I have published.",
    },
    friends: {
      title: "Share",
      lead: "Articles, photos, game screenshots, and videos.",
      all: "All",
      article: "Articles",
      photo: "Photos",
      screenshot: "Screenshots",
      video: "Videos",
      empty: "Nothing shared yet.",
      back: "Back to Share",
    },
    privacy: {
      title: "Privacy Policy",
      lead: "Replace this with your own privacy policy. It can later be loaded from Markdown.",
      collectTitle: "What we collect",
      collectBody:
        "This site does not include analytics by default. If you add analytics later, describe the collection scope here.",
      contactTitle: "Contact",
      contactBody: "To update this policy, edit this page directly. You can also reach me at wxyd11@126.com.",
    },
    notFound: {
      body: "This page does not exist, or it has been moved.",
      back: "Back to home",
    },
  },
} as const;

export type Messages = (typeof messages)[Locale];
