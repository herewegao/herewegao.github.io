# JerryRigEmbedded

[Jerry 的个人博客](https://jerryrigembedded.github.io/) · [文章](https://jerryrigembedded.github.io/insight/) · [项目](https://jerryrigembedded.github.io/projects/) · [日常](https://jerryrigembedded.github.io/dailies/) · [关于](https://jerryrigembedded.github.io/about/)

基于 [Margin Notes · 页边笔记](https://github.com/slackkai/astro-margin-notes/tree/00b09d13567dc678f1d2e38e4b4653ceec2e0d41) 和 Astro，使用 GitHub Actions 构建并发布到 GitHub Pages。

## 更新内容

- 文章：`src/content/insight/<slug>/index.md`，附件放在同级的 `attachments/`。
- 项目：`src/content/projects/<slug>/index.md`，可在 `links.github` 配置项目地址。
- 日常：`src/content/dailies/<slug>.md`，关于：`src/content/about/about.md`。
- 站名、简介和链接：`src/data/site.json`。导航、配色和机械臂：`src/config.ts`。
- 在文章开头填写 `title`、`date`，可选 `description`、`tags` 和 `updated`。未完成的文章使用 `draft: true`。公开仓库里的草稿源码仍然公开。
- 保留原来 8 篇文章和插图的日期路径；更新时不要随意重命名这些条目。旧链接由 `scripts/legacy.mjs` 在构建时生成。

## 本地预览

使用 Node.js 24，在克隆的仓库根目录运行：

```sh
npm ci
npm run dev
```

完整检查与预览（包括全文搜索）：

```sh
npm run check
npm test
npm run build
npm run verify
npm run preview
```

推送到 `main` 后，GitHub Actions 自动检查并部署 `dist/`，不需要提交构建产物。发布失败时先查看 [Actions](https://github.com/JerryRigEmbedded/jerryrigembedded.github.io/actions) 的构建日志。

[主题写作语法](docs/SYNTAX.md) · [原主题许可](LICENSE)
