# cclouds.github.io

个人主页使用 Astro、TypeScript 和 Markdown。GitHub Pages 继续从仓库根目录提供静态文件。

## 本地预览

使用 Node.js 24 和 pnpm 10.33.0。

```sh
pnpm install --frozen-lockfile
pnpm audit
pnpm exec playwright install chromium
pnpm build
pnpm test
pnpm preview
```

构建会更新站点根目录的 HTML、搜索索引和站点地图。预览和浏览器测试使用 dist。提交时一并提交源文件和根目录生成的静态文件。

SVGO 4.1.0 的选择器依赖在 package.json 中单独指定修复版本。升级 SVGO 时，检查上游是否已采用 css-what 8.1 和 domutils 4.1 或更高版本，满足后移除对应的 overrides。

## 写文章

在 content 下新建 Markdown 文件。日期用引号包起来，路径用年月日和固定短名，保留末尾斜杠。

```md
---
title: "第一篇笔记"
date: "2026-01-01"
path: "/2026/01/01/first-note/"
topic: "工具"
tags: ["开发工具"]
---

## 背景

在这里写正文。
```

运行 pnpm build 后，文章会出现在历史归档、全文搜索和站点地图。历史文章的 legacy 标记保留原文 HTML、代码高亮和标题锚点。旧的分页与标签页保存在 src/archives.json，Atom 订阅保留历史快照。

作品内容维护在 src/data.ts，预览图在 img/works，发布前检查截图中的示例数据。
