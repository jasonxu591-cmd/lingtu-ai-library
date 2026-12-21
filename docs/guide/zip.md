# 打包多文件网站

当网页引用了单独的图片或样式表时，单传 HTML 会漏掉这些文件。用一个 ZIP 保存它们之间的目录关系。

## 整理文件

将首页命名为 index.html。<a :href="withBase('/assets/cover.svg')" download="cover.svg">下载示例封面</a>，放进同级的 images 文件夹。

```text
index.html
images/
  cover.svg
```

在正文标题下插入这行代码，双击首页检查图片。

```html
<img src="./images/cover.svg" width="320" style="max-width:100%" alt="几何线条封面">
```

## 压缩并检查

选中 index.html 和 images 一起压缩。ZIP 文件不能超过 10 MB，解压后合计不超过 25 MB，最多 200 个文件。

把压缩包解压到新的空目录再打开首页。若图片消失，核对文件名大小写，确认路径没有指向原电脑的桌面。

## 上传 ZIP

在[网页发布](https://link2.cn/t/web-publish)选择压缩包。已有分享链接时可以[更新原网页](./update)。

<script setup>
import { withBase } from 'vitepress'
</script>
