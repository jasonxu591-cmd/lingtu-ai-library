# 灵途 AI 图书馆 · Lingtu AI Library

收藏灵途的每一份知识、灵感与实践。第一辑从[发布第一张网页](docs/guide/first.md)开始。

## 本地阅读

使用 Node.js 24。在本仓库根目录运行以下命令，打开终端打印的地址。

```sh
npm ci
npm run dev
```

## 添加馆藏

1. 按栏目在 docs 下添加 Markdown。首行用一级标题，二级标题会进入文章大纲。
2. 在 [catalog.mjs](docs/.vitepress/catalog.mjs) 对应的 items 里追加标题和文件名（不含扩展名）。每栏第一篇是书架入口，教程馆的章节同时出现在首页。
3. 公开素材、模板和独立网页分别放在 docs/public 下的 assets、templates、webpages。引用方式见[模板页源码](docs/templates/manual.md)。这些目录会原样公开，勿放草稿、未授权素材或隐私数据。
4. 运行 npm test 和 npm run build，再用 npm run preview 检查导航、搜索和下载。

## 发布

在独立 GitHub 仓库的 Settings → Pages 中选择 GitHub Actions。推送 main 或手动执行 Pages 工作流即可部署。站点路径由 Pages 配置提供。可用以下命令模拟项目子路径。

```sh
SITE_BASE=/lingtu-ai-library/ npm run build
SITE_BASE=/lingtu-ai-library/ npm run preview
```

单独分享时，可直接将 [HTML 模板](docs/public/templates/handbook.html) 或[自检清单](docs/public/webpages/check.html)上传到[灵途网页发布](https://link2.cn/t/web-publish)。多文件作品按[打包指南](docs/guide/zip.md)处理。

## 授权

公开发布前需确定代码、教程和素材的许可范围。品牌标识及第三方素材的使用以各自授权为准。
