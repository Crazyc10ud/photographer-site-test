# Lumina Photography

摄影师个人网站 — 暗色艺术风格，使用 Next.js + TypeScript + Tailwind CSS 构建。

## 技术栈

- **Next.js** — React 框架
- **TypeScript** — 类型安全
- **Tailwind CSS** — 样式框架
- **Google Fonts** — Playfair Display + Inter

## 页面

| 页面 | 路由 | 功能 |
|------|------|------|
| 首页 | `/` | Hero + 精选作品 + 介绍 |
| 作品集 | `/portfolio` | 分类筛选 + Masonry 瀑布流 + Lightbox |
| 关于 | `/about` | 个人介绍 + 时间线 + 设备专长 |
| 联系 | `/contact` | 联系表单 + 社交媒体链接 |

## 本地开发

```bash
npm install
npm run dev
# 打开 http://localhost:3000
```

## 构建生产版本

```bash
npm run build
npm run start
```

## 部署

推送到 GitHub 后，在 [vercel.com](https://vercel.com) 导入仓库即可自动部署。

或者使用 Vercel CLI：

```bash
npx vercel --prod
```
# photographer-site-test
