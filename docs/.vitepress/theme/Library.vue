<script setup>
import { withBase } from "vitepress";
import { shelves } from "../catalog.mjs";
</script>
<template>
  <main class="library">
    <header>
      <small>LINGTU AI LIBRARY</small>
      <h1>灵途 AI 图书馆</h1>
    </header>
    <section
      v-for="shelf in shelves"
      :key="shelf.id"
      :id="shelf.id"
      :aria-label="shelf.name"
    >
      <h2>{{ shelf.name }}</h2>
      <div class="shelf">
        <article v-for="book in shelf.books" :key="book.title">
          <a
            class="cover"
            :href="withBase(book.chapters[0].link)"
            :aria-label="'开始阅读《' + book.title + '》'"
          >
            <small>{{ shelf.name }}</small>
            <strong>{{ book.title }}</strong>
            <svg
              viewBox="0 0 160 120"
              fill="none"
              stroke="currentColor"
              stroke-width="1.4"
              aria-hidden="true"
            >
              <ellipse
                v-for="n in 12"
                :key="n"
                cx="80"
                cy="60"
                rx="53"
                ry="21"
                :transform="'rotate(' + 15 * n + ' 80 60)'"
              />
            </svg>
          </a>
          <div class="contents">
            <small>{{ book.type }}　/　共 {{ book.chapters.length }} 章</small>
            <h3>{{ book.title }}</h3>
            <p>{{ book.summary }}</p>
            <ol>
              <li v-for="(chapter, i) in book.chapters" :key="chapter.link">
                <a :href="withBase(chapter.link)"
                  ><span>{{ String(i + 1).padStart(2, "0") }}</span
                  >{{ chapter.text }}<span aria-hidden="true">→</span></a
                >
              </li>
            </ol>
          </div>
        </article>
      </div>
    </section>
  </main>
</template>
