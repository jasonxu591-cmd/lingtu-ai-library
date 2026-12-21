# 灵途 AI 图书馆 · Lingtu AI Library

按产品整理系列教程、素材和案例。

## 本地阅读

使用 Node.js 24。在本仓库根目录运行以下命令，打开终端打印的地址。

```sh
npm ci
npm run dev
```

## 添加馆藏

1. 在 docs 下对应产品的 tutorials、assets 或 cases 目录中创建 Markdown 文件，首行使用一级标题。
2. 在 [catalog.mjs](docs/.vitepress/catalog.mjs) 中定位对应产品和目录，向它独立的 books 数组登记书名 title 和章节 chapters。每章的 text 与标题一致，link 为不带扩展名的站内路径。
3. 配套文件放在 docs/public 下。确认可以公开分享后再上传。
4. 运行 npm test 和 npm run build，再用 npm run preview 检查导航、搜索和下载。

## 发布

在独立 GitHub 仓库的 Settings → Pages 中选择 GitHub Actions。推送 main 或手动执行 Pages 工作流即可部署。站点路径由 Pages 配置提供。可用以下命令模拟项目子路径。

```sh
SITE_BASE=/lingtu-ai-library/ npm run build
SITE_BASE=/lingtu-ai-library/ npm run preview
```

## 授权

目前尚未指定开源许可证。品牌标识及第三方素材的使用以各自授权为准。
