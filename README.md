# kangjiamu 的技术博客

以 [AstroPaper](https://github.com/satnaing/astro-paper) 为基础，沿用 [guoeho 的定制版](https://github.com/guoeho/guoeho.github.io) 中的数学公式、响应式表格和图片预览。模板使用 [MIT 许可](LICENSE)。

## 本地预览

使用 Node.js 24 和 pnpm 11.25.0。在仓库根目录运行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm dev
```

开发时保存文章后会自动刷新。全文搜索使用最近一次构建的索引。检查正式版本时先执行 `pnpm build`，再执行 `pnpm preview`。

## 写文章

在 `src/content/posts/` 新建 Markdown 文件。例如 `my-first-post.md` 对应网址 `/posts/my-first-post/`。

```markdown
---
title: 一次推理请求经过哪些阶段？
description: 从请求进入队列到返回第一个 token，拆解首字延迟。
pubDatetime: 2026-12-20T09:00:00+08:00
tags: [AI Infra, 推理优化]
draft: true
---

## 请求排队

在这里写正文。
```

- 删除 `draft: true` 即可预览文章。生产构建会跳过草稿及上海时区未来日期的文章，到期后需要重新构建。
- 使用 `featured: true` 在首页置顶。更新文章时可以添加 `modDatetime`。
- 使用二级、三级标题生成目录。行内公式用 `$...$`，单独成行用 `$$...$$`。代码块在三个反引号后写语言名，例如 `python`、`cpp`。
- 图片放到 `public/images/`，在正文中写 `![说明](/images/example.svg)`。嵌入交互组件时使用 MDX，可参考 [跨层注意力交互图](src/content/posts/attention-residuals.mdx)。
- 站点名称、GitHub 链接、时区和分页在 [站点配置](astro-paper.config.ts) 中修改。[关于页](src/content/pages/about.md) 可以直接编辑。默认分享图为 `public/cover.png`，单篇文章可用 `ogImage` 覆盖。

## 发布到 GitHub Pages

按 [Astro 部署指南](https://docs.astro.build/en/guides/deploy/github/) 将仓库的 Settings → Pages → Build and deployment → Source 设为 GitHub Actions。推送到 `main` 后，[工作流](.github/workflows/deploy.yml) 会构建并发布 `dist/` 到 https://kangjiamu.github.io/。无需提交构建产物。
