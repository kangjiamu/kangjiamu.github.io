import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://kangjiamu.github.io/",
    title: "kangjiamu",
    description: "分享 AI Infra 与模型架构的技术笔记。",
    author: "kangjiamu",
    profile: "https://github.com/kangjiamu",
    ogImage: "cover.png",
    lang: "zh-CN",
    timezone: "Asia/Shanghai",
  },
  posts: { perPage: 10, perIndex: 5 },
  features: {
    lightAndDarkMode: true,
    showArchives: true,
    showBackButton: true,
    search: "pagefind",
    toc: true,
  },
  socials: [
    {
      name: "github",
      url: "https://github.com/kangjiamu",
      linkTitle: "GitHub",
    },
  ],
});
