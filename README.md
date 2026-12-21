# 灵途 AI 图书馆 · Lingtu AI Library

收藏灵途的每一份知识、灵感与实践。第一辑从[发布第一张网页](docs/guide/first.md)开始。

## 本地阅读

使用 Node.js 24。在本仓库根目录运行以下命令，打开终端打印的地址。

```sh
npm ci
npm run dev
```

## 添加馆藏

1. 按产品和书名在 docs 下组织 Markdown。首行用一级标题，二级标题会进入文章大纲。已发布的章节保持原路径。
2. 在 [catalog.mjs](docs/.vitepress/catalog.mjs) 找到产品书架，在 books 中添加教程、素材集或案例。按阅读顺序填写 chapters，每章的 text 与标题一致，link 使用不带扩展名的站内路径。
3. 配套文件放在 docs/public 下，在章节中提供下载，参见[第一章源码](docs/guide/first.md)。只添加可公开分享的内容。有第一本书时再创建产品书架。
4. 运行 npm test 和 npm run build，再用 npm run preview 检查导航、搜索和下载。

## 发布

在独立 GitHub 仓库的 Settings → Pages 中选择 GitHub Actions。推送 main 或手动执行 Pages 工作流即可部署。站点路径由 Pages 配置提供。可用以下命令模拟项目子路径。

```sh
SITE_BASE=/lingtu-ai-library/ npm run build
SITE_BASE=/lingtu-ai-library/ npm run preview
```

单独分享时，可直接将 [HTML 模板](docs/public/templates/handbook.html)上传到[灵途网页发布](https://link2.cn/t/web-publish)。多文件作品按[打包指南](docs/guide/zip.md)处理。

## 授权

目前尚未指定开源许可证。品牌标识及第三方素材的使用以各自授权为准。
