# 个人主页

按 [ARCHITECTURE.md](./ARCHITECTURE.md) 初始化的 Next.js App Router 项目。当前是可运行骨架：侧栏、五个页面、主题变量和占位数据都已接好，内容和样式可以继续自己改。

## 环境

需要 Node.js 20.9 或更高。这台机器的系统 PATH 仍指向旧版 Node，可先用便携版：

```powershell
$env:PATH = "D:\nodejs22\node-v22.24.0-win-x64;" + $env:PATH
node -v
```

## 启动

```powershell
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

## 先改这些文件

- `src/data/site.ts`：名字、简介、博客地址
- `src/data/socials.ts`：社交链接
- `src/data/projects.ts`：项目
- `src/data/writings.ts`：文章
- `src/data/shares.ts`：分享内容
- `public/share/`：分享用的照片、截图和视频
- `src/app/page.tsx`：首页文案
- `src/app/privacy-policy/page.tsx`：隐私政策
- `src/i18n/messages.ts`：中英文界面文案
- 顶栏右侧的「中文 / EN」切换语言

## 发布到 GitHub Pages

站点会发布到 [https://wwwwwxyd.github.io/](https://wwwwwxyd.github.io/)。

1. 把代码推到仓库 `wwwwwxyd/wwwwwxyd.github.io` 的 `main` 分支
2. 在仓库 Settings → Pages 里，Source 选 GitHub Actions
3. 等 Actions 跑完后，别人就可以打开上面的地址

本地先确认静态导出：

```powershell
npm run build
```

生成结果在 `out/`。

## 下一步

1. 换成你自己的文案和链接
2. 补图标、头像、OG 图
3. 按架构文件继续做 GitHub 统计、滚动标题和细节动画
