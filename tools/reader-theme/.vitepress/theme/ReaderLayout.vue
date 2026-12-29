<script setup>
import Teek, { useStorage } from 'vitepress-theme-teek'
import { readerKey } from './preferences.js'
import { useData } from 'vitepress'
import { onMounted, watch } from 'vue'
const { isDark } = useData()
// Both dialogs operate the same Teek controls. Closing one must never
// leave a second, invisible spotlight or a stale independent width.
const enabled = useStorage(readerKey('spotlight'), true)
const style = useStorage(readerKey('spotlightStyle'), 'aside')
const layout = useStorage(readerKey('layoutMode'), 'original')
onMounted(() => {
  window.readerTheme = {
    get spotlight() { return enabled.value ? style.value : 'off' },
    set spotlight(value) {
      if (value !== 'off') style.value = value
      enabled.value = value !== 'off'
    },
    get custom() { return layout.value !== 'original' },
    useTextWidth() { layout.value = 'original' },
  }
  watch([enabled, style, layout], () => window.dispatchEvent(new Event('reader:theme')), { flush: 'post' })
  window.bookAppearance = (d) => { if(isDark.value !== d) isDark.value = d }
  watch(isDark, (d) => window.dispatchEvent(new CustomEvent('vp-appearance',{detail:d})))
})
</script>
<template>
  <Teek.Layout>
    <template #nav-bar-title-before><span id="vp-book-title">双语书架</span></template>
    <template #nav-bar-content-before><div id="vp-find"></div></template>
    <template #nav-bar-content-after><div id="bar"></div></template>
    <template #sidebar-nav-after><div id="toc"></div></template>
    <template #aside-top><div id="outline"></div></template>
    <template #layout-bottom>
      <div id="progress"></div>
      <button id="veil" aria-label="收起目录" hidden></button>
    </template>
  </Teek.Layout>
</template>
