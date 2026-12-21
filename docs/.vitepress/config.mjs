import { defineConfig } from "vitepress";
import { shelves } from "./catalog.mjs";

export default defineConfig({
  title: "灵途 AI 图书馆",
  lang: "zh-CN",
  description: "按产品浏览灵途 AI 系列教程与配套素材。",
  base: process.env.SITE_BASE || "/",
  themeConfig: {
    nav: [
      { text: "产品书架", link: "/" },
      ...(shelves.length > 1
        ? shelves.map((s) => ({ text: s.name, link: "/#" + s.id }))
        : []),
    ],
    sidebar: Object.fromEntries(
      shelves.flatMap((s) =>
        s.folders
          .flatMap((folder) => folder.books)
          .flatMap((book) =>
            book.chapters.map(({ link }) => [
              link,
              [
                { text: s.name, link: "/#" + s.id },
                { text: book.title, items: book.chapters },
              ],
            ]),
          ),
      ),
    ),
    outline: { label: "本页目录" },
    sidebarMenuLabel: "馆藏目录",
    returnToTopLabel: "回到顶部",
    docFooter: { prev: "上一章", next: "下一章" },
    darkModeSwitchLabel: "外观",
    search: shelves.some((s) => s.folders.some((f) => f.books.length))
      ? {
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
        }
      : undefined,
  },
});
