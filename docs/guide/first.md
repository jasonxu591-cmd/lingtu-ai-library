# 发布第一张网页

准备一张可以发给朋友的操作指南。第一次练习只需要一个 HTML 文件。

## 先在本地试读

<a :href="withBase('/templates/handbook.html')" download="index.html">下载 HTML 模板</a>，双击预览。用文本编辑器将标题和步骤换成自己的内容，按 UTF-8 保存，保留 .html 后缀。刷新浏览器，确认中文显示正常。

## 生成分享链接

登录[灵途网页发布](https://link2.cn/t/web-publish)，选择修改好的文件，填写方便自己查找的标题。新建链接会消耗算力，确认页面显示的费用后再发布。

## 检查读者视角

复制链接，用手机浏览器打开。检查标题、换行和按钮，也可以保存二维码，放进课程讲义里。

::: warning 分享前检查
拿到链接的人都能访问网页。请移除账号信息、私人图片和内部链接。
:::

如果页面需要引用本地图片，继续阅读[多文件打包指南](./zip)。

<script setup>
import { withBase } from 'vitepress'
</script>
