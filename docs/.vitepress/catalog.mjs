// 每个产品一个书架。只登记已有内容的书，保留已发布的章节路径。
export const shelves = [
  {
    id: "toolbox",
    name: "灵途工具箱",
    books: [
      {
        title: "网页发布入门",
        type: "教程",
        summary: "从一个 HTML 文件开始，发布网页，再用原来的二维码分享更新后的内容。",
        chapters: [
          { text: "发布第一张网页", link: "/guide/first" },
          { text: "打包多文件网站", link: "/guide/zip" },
          { text: "更新网页与二维码", link: "/guide/update" },
        ],
      },
    ],
  },
];
