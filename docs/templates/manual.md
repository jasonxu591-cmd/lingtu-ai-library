# 一页式教程模板

用一张标题加三步操作，做一份手机上就能读完的操作手册。模板自带样式，可以离线打开。

<a :href="withBase('/templates/handbook.html')" target="_blank" rel="noopener" data-external>预览独立网页</a> · <a :href="withBase('/templates/handbook.html')" download="index.html">下载 HTML 模板</a>

## 改成你的教程

用文本编辑器打开下载的文件。同步替换 title 和 h1 中的标题，再逐条修改 li 标签里的文字。保留标签和样式，保存后刷新预览。

## 试着写一篇

参考[操作笔记改写案例](/cases/notes)，把自己刚完成的一件事写成三步。准备好后按[首次发布指南](/guide/first)分享。

<script setup>
import { withBase } from 'vitepress'
</script>
