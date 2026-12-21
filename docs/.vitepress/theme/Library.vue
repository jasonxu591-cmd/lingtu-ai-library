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
        <div class="folder" v-for="folder in shelf.folders" :key="folder.id">
          <h3>
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              stroke-linejoin="round"
              stroke-width="1.7"
              aria-hidden="true"
            >
              <path
                d="M2 18V6a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"
              />
            </svg>
            {{ folder.name }}
          </h3>
          <a
            v-for="book in folder.books"
            :key="book.title"
            :href="withBase(book.chapters[0].link)"
            >{{ book.title }}</a
          >
        </div>
      </div>
    </section>
  </main>
</template>
