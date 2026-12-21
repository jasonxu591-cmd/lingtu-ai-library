import { defineConfig } from "vitepress";
import { shelves } from "./catalog.mjs";

export default defineConfig({
  title: "灵途 AI 图书馆",
  lang: "zh-CN",
  description: "浏览灵途 AI 产品教程，下载创作素材和网页模板，体验交互案例。",
  base: process.env.SITE_BASE || "/",
  themeConfig: {
    nav: [
      { text: "书架", link: "/" },
      ...shelves.map((s) => ({
        text: s.text,
        link: s.items[0].link,
        activeMatch: "^/" + s.path + "/",
      })),
    ],
    sidebar: shelves.map(({ text, items }) => ({ text, items })),
    outline: { label: "本页目录" },
    sidebarMenuLabel: "馆藏目录",
    returnToTopLabel: "回到顶部",
    docFooter: { prev: "上一篇", next: "下一篇" },
    darkModeSwitchLabel: "外观",
    search: {
      provider: "local",
      options: {
        miniSearch: {
          options: {
            tokenize: (str) =>
              str.toLowerCase().match(/[\u3400-\u9fff]|[a-z0-9]+/g) || [],
          },
          searchOptions: { combineWith: "AND" },
        },
        translations: {
          button: { buttonText: "搜索馆藏", buttonAriaLabel: "搜索馆藏" },
          modal: {
            noResultsText: "没有找到相关馆藏",
            resetButtonTitle: "清空搜索",
            footer: {
              selectText: "选择",
              navigateText: "切换",
              closeText: "关闭",
            },
          },
        },
      },
    },
  },
});
