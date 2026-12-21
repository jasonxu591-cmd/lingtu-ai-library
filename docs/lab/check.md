# 发布前自检

逐项打开你的网页核对，完成一项就勾选一项。本页只记录当前勾选状态，不会上传文件。

<iframe title="网页发布检查清单" :src="withBase('/webpages/check.html')" style="width:100%;height:340px;border:0;border-radius:16px"></iframe>

## 离线使用

<a :href="withBase('/webpages/check.html')" download>下载独立检查清单</a>，双击文件即可使用。它本身也是一个可以单独发布的 HTML 网页。

<script setup>
import { withBase } from 'vitepress'
</script>
