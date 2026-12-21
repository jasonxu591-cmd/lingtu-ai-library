<script setup>
import { withBase } from "vitepress";
import { shelves } from "../catalog.mjs";
</script>
<template>
  <main class="library">
    <header>
      <div>
        <small>LINGTU AI LIBRARY</small>
        <h1>灵途 AI 图书馆</h1>
        <p>收藏灵途的每一份知识、灵感与实践。</p>
      </div>
      <a class="start" :href="withBase(shelves[0].items[0].link)"
        >开始阅读　→</a
      >
    </header>
    <section aria-label="馆藏书架" class="shelf">
      <a
        v-for="(s, i) in shelves"
        :key="s.path"
        :href="withBase(s.items[0].link)"
        class="volume"
      >
        <div class="book">
          <small>NO. 0{{ i + 1 }}</small>
          <strong>{{ s.title }}</strong>
          <svg
            viewBox="0 0 160 120"
            fill="none"
            stroke="currentColor"
            stroke-width="1.4"
            aria-hidden="true"
          >
            <g v-for="n in 12" :key="n">
              <ellipse
                v-if="i === 0"
                cx="80"
                cy="60"
                rx="53"
                ry="21"
                :transform="'rotate(' + 15 * n + ' 80 60)'"
              />
              <path
                v-if="i === 1"
                :d="
                  'M10 ' +
                  (n * 5 + 34) +
                  ' Q46 -20 80 ' +
                  (n * 6 + 22) +
                  ' T150 ' +
                  (n * 4 + 10)
                "
              />
              <rect
                v-if="i === 2"
                :x="12 + n * 5"
                :y="6 + n * 3"
                width="76"
                height="72"
                rx="6"
              />
              <ellipse
                v-if="i === 3"
                :cx="44 + n * 5.5"
                cy="60"
                rx="32"
                ry="46"
              />
              <path
                v-if="i === 4"
                :d="'M' + n * 6 + ' 103 L80 12 L' + (160 - n * 6) + ' 103 Z'"
              />
              <ellipse
                v-if="i === 5"
                cx="80"
                :cy="14 + n * 7"
                rx="56"
                ry="13"
              />
            </g>
          </svg>
          <small>{{ s.en }}</small>
        </div>
        <b>{{ s.text }} <span>↗</span></b>
      </a>
    </section>
    <section class="route">
      <small>VOL. 01　 /　 灵途工具箱</small>
      <h2>网页发布入门</h2>
      <div>
        <a
          v-for="(item, i) in shelves[0].items"
          :key="item.link"
          :href="withBase(item.link)"
        >
          <span>0{{ i + 1 }}</span
          >{{ item.text }}<span>→</span></a
        >
      </div>
    </section>
  </main>
</template>
