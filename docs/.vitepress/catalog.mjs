function product(id, name) {
  return {
    id,
    name,
    folders: [
      { id: "tutorials", name: "系列教程", books: [] },
      { id: "assets", name: "素材", books: [] },
      { id: "cases", name: "案例", books: [] },
    ],
  };
}

export const shelves = [
  product("lingtu-ai-publish", "灵途 AI 发布"),
  product("kuaijian", "灵途快剪"),
  product("toolbox", "灵途工具箱"),
  product("sound-master", "灵途声音大师"),
];
