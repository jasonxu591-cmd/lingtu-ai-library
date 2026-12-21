export const shelves = [
  {
    text: "教程馆",
    title: "网页发布入门",
    en: "PUBLISH",
    path: "guide",
    items: [
      ["发布第一张网页", "first"],
      ["打包多文件网站", "zip"],
      ["更新网页与二维码", "update"],
    ],
  },
  {
    text: "素材馆",
    title: "配色与图形",
    en: "PALETTE",
    path: "resources",
    items: [["几何封面素材", "cover"]],
  },
  {
    text: "模板馆",
    title: "单页手册",
    en: "TEMPLATE",
    path: "templates",
    items: [["一页式教程模板", "manual"]],
  },
  {
    text: "案例馆",
    title: "创作实例",
    en: "STUDY",
    path: "cases",
    items: [["把操作笔记改成教程", "notes"]],
  },
  {
    text: "实验室",
    title: "交互小试验",
    en: "PLAY",
    path: "lab",
    items: [["发布前自检", "check"]],
  },
  {
    text: "档案室",
    title: "馆藏记录",
    en: "ARCHIVE",
    path: "archive",
    items: [["第一辑 · 网页发布", "vol-01"]],
  },
].map((s) => ({
  ...s,
  items: s.items.map(([text, slug]) => ({
    text,
    link: "/" + s.path + "/" + slug,
  })),
}));
