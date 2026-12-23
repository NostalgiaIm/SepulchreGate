<script setup lang="ts">
/**
 * 文件职责：呈现哥特桌面舞台、磁贴画布、收纳盒与 Dock。
 *
 * 依赖：
 * - stores/desktop.ts → 磁贴、主题、收纳与通知
 * - styles/global.scss → 主题变量与视觉组件
 *
 * 入口：
 * - App.vue → src/main.ts 挂载的单页根组件
 */

import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useDesktopStore } from './stores/desktop';
import type { TileRecord } from './types/desktop';

const desktop = useDesktopStore();
const searchQuery = ref('');
const selectedTileId = ref('tile-clock');
const settingsTab = ref<'appearance' | 'desktop'>('appearance');
const now = ref(new Date());
let clockTimer = 0;

const dateHeading = computed(function () {
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
    .format(now.value)
    .toLocaleUpperCase();
});

const monthLabel = computed(function () {
  return new Intl.DateTimeFormat('en', { month: 'short' })
    .format(now.value)
    .toLocaleUpperCase();
});

const dayLabel = computed(function () {
  return new Intl.DateTimeFormat('en', { day: '2-digit' }).format(now.value);
});

const weekdayLabel = computed(function () {
  return new Intl.DateTimeFormat('zh-CN', { weekday: 'long' }).format(now.value);
});

const clockLabel = computed(function () {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now.value);
});

onMounted(function () {
  clockTimer = window.setInterval(function () {
    now.value = new Date();
  }, 30_000);
});

onUnmounted(function () {
  window.clearInterval(clockTimer);
});

const filteredTiles = computed(function () {
  const query = searchQuery.value.trim().toLocaleLowerCase();
  if (!query) return desktop.tiles;

  return desktop.tiles.filter(function (tile) {
    return `${tile.title} ${tile.subtitle}`.toLocaleLowerCase().includes(query);
  });
});

const selectedTile = computed(function () {
  return desktop.tiles.find(function (tile) {
    return tile.id === selectedTileId.value;
  });
});

function selectTile(tile: TileRecord) {
  selectedTileId.value = tile.id;
  desktop.notify(`${tile.title} · 已选中`);
}

function handleTileKeydown(event: KeyboardEvent, tile: TileRecord) {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  selectTile(tile);
}

function openSettings() {
  desktop.settingsOpen = true;
}
</script>

<template>
  <main class="desktop" :data-theme="desktop.theme">
    <div class="desktop__grain" aria-hidden="true"></div>

    <header class="topbar">
      <a class="brand" href="#home" aria-label="SepulchreGate 首页">
        <span class="brand__mark" aria-hidden="true">✣</span>
        <span class="brand__name">SEPULCHRE<span>GATE</span></span>
      </a>

      <div class="topbar__center">
        <span class="topbar__sigil" aria-hidden="true">✧</span>
        <span>THE SANCTUM</span>
        <span class="topbar__divider"></span>
        <span>个人空间</span>
      </div>

      <div class="topbar__actions">
        <span class="system-status"><i></i> 系统静谧</span>
        <button
          class="icon-button"
          type="button"
          aria-label="打开设置"
          title="设置"
          @click="openSettings"
        >
          <span aria-hidden="true">⚙</span>
        </button>
        <button class="avatar" type="button" aria-label="用户菜单">A</button>
      </div>
    </header>

    <div class="workspace">
      <aside class="rail" aria-label="桌面导航">
        <button class="rail__item rail__item--active" type="button" aria-label="舞台">
          <span aria-hidden="true">⌂</span>
          <small>舞台</small>
        </button>
        <button class="rail__item" type="button" aria-label="收纳">
          <span aria-hidden="true">▤</span>
          <small>收纳</small>
        </button>
        <button class="rail__item" type="button" aria-label="灵感">
          <span aria-hidden="true">✧</span>
          <small>灵感</small>
        </button>
        <span class="rail__spacer"></span>
        <button class="rail__item" type="button" aria-label="帮助" @click="desktop.notify('帮助与快捷键指南即将到来')">
          <span aria-hidden="true">?</span>
          <small>帮助</small>
        </button>
      </aside>

      <section class="stage" aria-label="桌面舞台">
        <div class="stage__heading">
          <div>
            <p class="eyebrow"><span>✧</span> {{ dateHeading }}</p>
            <h1>夜幕<span>降临</span></h1>
            <p class="stage__subtitle">愿你在此处，寻得片刻宁静。</p>
          </div>
          <div class="stage__heading-actions">
            <label class="search-box">
              <span aria-hidden="true">⌕</span>
              <input v-model="searchQuery" type="search" placeholder="搜索舞台" />
              <kbd>⌘ K</kbd>
            </label>
            <button class="add-button" type="button" @click="desktop.addTile">
              <span aria-hidden="true">＋</span> 添加磁贴
            </button>
          </div>
        </div>

        <div class="stage__content">
          <section class="tile-section" aria-labelledby="tiles-title">
            <div class="section-heading">
              <div class="section-heading__label">
                <span class="section-heading__line"></span>
                <h2 id="tiles-title">我的舞台</h2>
                <span class="section-heading__count">{{ filteredTiles.length }} OBJECTS</span>
              </div>
              <button class="text-button" type="button" @click="desktop.notify('舞台已整齐排列')">
                排列 <span aria-hidden="true">⌄</span>
              </button>
            </div>

            <div class="tile-grid">
              <article
                v-for="tile in filteredTiles"
                :key="tile.id"
                class="tile"
                :class="[
                  `tile--${tile.size}`,
                  `tile--${tile.tone}`,
                  { 'tile--selected': selectedTileId === tile.id },
                ]"
                role="button"
                tabindex="0"
                :aria-label="`${tile.title}，${tile.subtitle}`"
                @click="selectTile(tile)"
                @keydown="handleTileKeydown($event, tile)"
              >
                <span class="tile__corner tile__corner--top"></span>
                <span class="tile__corner tile__corner--bottom"></span>
                <span class="tile__glyph" aria-hidden="true">{{ tile.glyph }}</span>
                <span class="tile__copy">
                  <span class="tile__title">{{ tile.title }}</span>
                  <span class="tile__subtitle">{{ tile.subtitle }}</span>
                </span>
                <button
                  class="tile__menu"
                  type="button"
                  :aria-label="`移除${tile.title}`"
                  @click.stop="desktop.removeTile(tile.id)"
                >
                  ···
                </button>
                <span v-if="tile.id === selectedTileId" class="tile__selected-mark">✦</span>
              </article>

              <button class="tile tile--add" type="button" @click="desktop.addTile">
                <span class="tile--add__plus">＋</span>
                <span>添置新物</span>
              </button>
            </div>
          </section>

          <section class="storage-section" aria-labelledby="storage-title">
            <div class="section-heading">
              <div class="section-heading__label">
                <span class="section-heading__line"></span>
                <h2 id="storage-title">桌面收纳</h2>
                <span class="section-heading__count">GATHER YOUR FRAGMENTS</span>
              </div>
              <button class="text-button" type="button" @click="desktop.addStorage">
                <span aria-hidden="true">＋</span> 新建收纳盒
              </button>
            </div>

            <div class="storage-grid">
              <button
                v-for="item in desktop.storage"
                :key="item.id"
                class="storage-card"
                :class="`storage-card--${item.tone}`"
                type="button"
                @click="desktop.notify(`${item.title} · 仅整理路径，不移动文件`)">
                <span class="storage-card__glyph" aria-hidden="true">{{ item.glyph }}</span>
                <span class="storage-card__copy">
                  <span>{{ item.title }}</span>
                  <small>{{ item.subtitle }}</small>
                </span>
                <span class="storage-card__arrow" aria-hidden="true">↗</span>
              </button>
            </div>
          </section>
        </div>

        <footer class="stage-footer">
          <span><i></i> {{ selectedTile?.title ?? '静谧时刻' }} 已准备就绪</span>
          <span>所有桌面项目均保存在本地</span>
        </footer>
      </section>

      <aside class="right-panel" aria-label="今日摘要">
        <div class="panel-date">
          <span class="panel-date__month">{{ monthLabel }}</span>
          <span class="panel-date__day">{{ dayLabel }}</span>
          <span class="panel-date__weekday">{{ weekdayLabel }}</span>
          <span class="panel-date__rule"></span>
          <span class="panel-date__phase">上弦月 · 62%</span>
        </div>

        <div class="moon-art" aria-label="上弦月">
          <span class="moon-art__orbit moon-art__orbit--one"></span>
          <span class="moon-art__orbit moon-art__orbit--two"></span>
          <span class="moon-art__moon"></span>
          <span class="moon-art__star moon-art__star--one">✦</span>
          <span class="moon-art__star moon-art__star--two">✧</span>
          <span class="moon-art__star moon-art__star--three">·</span>
        </div>

        <div class="quote-card">
          <span class="quote-card__mark">“</span>
          <p>在寂静之中，<br />灵魂终于听见自己。</p>
          <span class="quote-card__author">— THE NOCTURNE JOURNAL</span>
        </div>

        <div class="ambient-card">
          <div class="ambient-card__heading">
            <span>氛围</span>
            <span class="ambient-card__live"><i></i> LIVE</span>
          </div>
          <div class="ambient-card__track">
            <span class="ambient-card__art">♬</span>
            <span class="ambient-card__song">
              <strong>Gymnopédie No. 1</strong>
              <small>Erik Satie · Piano</small>
            </span>
            <button type="button" aria-label="播放音乐" @click="desktop.notify('正在播放 Gymnopédie No. 1')">▶</button>
          </div>
          <div class="ambient-card__progress"><i></i></div>
        </div>

        <div class="panel-bottom">
          <span class="panel-bottom__seal">✣</span>
          <span>IN UMBRA, LUX</span>
          <span class="panel-bottom__version">BUILD 0.1 · DEV</span>
        </div>
      </aside>
    </div>

    <nav class="dock" aria-label="快捷启动栏">
      <button type="button" aria-label="舞台首页" class="dock__item dock__item--active" @click="desktop.notify('已回到舞台')">
        <span>⌂</span>
      </button>
      <span class="dock__separator"></span>
      <button type="button" aria-label="文件收纳" class="dock__item" @click="desktop.notify('文件收纳已就绪')">
        <span>▤</span>
      </button>
      <button type="button" aria-label="夜曲" class="dock__item" @click="desktop.notify('夜曲电台已就绪')">
        <span>♫</span>
      </button>
      <button type="button" aria-label="笔记" class="dock__item" @click="desktop.notify('墨水与纸已就绪')">
        <span>✒</span>
      </button>
      <span class="dock__separator"></span>
      <button type="button" aria-label="切换主题" class="dock__item dock__item--theme" @click="desktop.toggleTheme">
        <span>☾</span>
      </button>
      <button type="button" aria-label="打开设置" class="dock__item" @click="openSettings">
        <span>⚙</span>
      </button>
      <span class="dock__clock">{{ clockLabel }}</span>
    </nav>

    <Transition name="toast">
      <div v-if="desktop.toastMessage" class="toast-message" role="status">
        <span>✧</span> {{ desktop.toastMessage }}
      </div>
    </Transition>

    <Transition name="modal">
      <div v-if="desktop.settingsOpen" class="modal-backdrop" @click.self="desktop.settingsOpen = false">
        <section class="settings-window" role="dialog" aria-modal="true" aria-labelledby="settings-title">
          <header class="settings-window__header">
            <div>
              <p class="eyebrow">SANCTUM CONFIGURATION</p>
              <h2 id="settings-title">舞台设置</h2>
            </div>
            <button class="icon-button" type="button" aria-label="关闭设置" @click="desktop.settingsOpen = false">×</button>
          </header>
          <div class="settings-window__body">
            <nav class="settings-tabs" aria-label="设置类别">
              <button
                type="button"
                :class="{ 'is-active': settingsTab === 'appearance' }"
                @click="settingsTab = 'appearance'">外观主题</button>
              <button
                type="button"
                :class="{ 'is-active': settingsTab === 'desktop' }"
                @click="settingsTab = 'desktop'">桌面行为</button>
            </nav>
            <div v-if="settingsTab === 'appearance'" class="settings-content">
              <h3>选择夜色</h3>
              <p>主题会即时应用，并保存在此设备。</p>
              <button class="theme-choice" type="button" @click="desktop.toggleTheme">
                <span class="theme-choice__swatch" :class="`theme-choice__swatch--${desktop.theme}`"></span>
                <span><strong>{{ desktop.theme === 'nocturne' ? '午夜石厅' : '血色暮光' }}</strong><small>点击切换另一套主题</small></span>
                <span class="theme-choice__check">✦</span>
              </button>
              <div class="settings-note"><span>✧</span> 色彩与氛围可随时调整，磁贴内容将保持不变。</div>
            </div>
            <div v-else class="settings-content">
              <h3>桌面收纳</h3>
              <p>收纳盒记录项目路径，不会移动或删除原文件。</p>
              <div class="settings-note"><span>◈</span> 贴边隐藏与系统 Dock 将在后续版本中提供。</div>
            </div>
          </div>
          <footer class="settings-window__footer">
            <span>SEPULCHREGATE · PREVIEW BUILD</span>
            <button class="add-button" type="button" @click="desktop.settingsOpen = false">完成</button>
          </footer>
        </section>
      </div>
    </Transition>
  </main>
</template>
