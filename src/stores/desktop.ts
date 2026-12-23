/**
 * 文件职责：维护可本地保存的磁贴、收纳盒与主题状态。
 *
 * 依赖：
 * - types/desktop.ts → 状态记录类型
 *
 * 入口：
 * - useDesktopStore() → 舞台组件的唯一状态入口
 */

import { defineStore } from 'pinia';
import type { StorageRecord, ThemeName, TileRecord } from '../types/desktop';

const STORAGE_KEY = 'sepulchregate.desktop.v1';

const starterTiles: TileRecord[] = [
  {
    id: 'tile-clock',
    title: '夜时',
    subtitle: 'THE HOUR OF DUSK',
    kind: 'widget',
    size: 'wide',
    glyph: '☾',
    tone: 'moon',
  },
  {
    id: 'tile-vault',
    title: '藏书阁',
    subtitle: 'ARCHIVE · 128 ITEMS',
    kind: 'folder',
    size: 'medium',
    glyph: '▤',
    tone: 'gold',
  },
  {
    id: 'tile-writing',
    title: '墨水与纸',
    subtitle: 'WRITING DESK',
    kind: 'app',
    size: 'medium',
    glyph: '✒',
    tone: 'wine',
  },
  {
    id: 'tile-music',
    title: '夜曲电台',
    subtitle: 'NOW PLAYING · NOCTURNE',
    kind: 'widget',
    size: 'wide',
    glyph: '♫',
    tone: 'violet',
  },
  {
    id: 'tile-design',
    title: '灵感碎片',
    subtitle: 'COLLECTION · 24 ITEMS',
    kind: 'folder',
    size: 'small',
    glyph: '✧',
    tone: 'rose',
  },
  {
    id: 'tile-calendar',
    title: '月历',
    subtitle: 'OCTOBER · WAXING MOON',
    kind: 'widget',
    size: 'small',
    glyph: '☽',
    tone: 'blue',
  },
];

const starterStorage: StorageRecord[] = [
  {
    id: 'storage-documents',
    title: '散落文稿',
    subtitle: '12 ITEMS',
    glyph: '▧',
    tone: 'gold',
  },
  {
    id: 'storage-images',
    title: '未分类图像',
    subtitle: '08 ITEMS',
    glyph: '▨',
    tone: 'rose',
  },
  {
    id: 'storage-downloads',
    title: '下载的遗物',
    subtitle: '03 ITEMS',
    glyph: '⌁',
    tone: 'violet',
  },
];

function readSavedState() {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (!serializedState) return null;

    return JSON.parse(serializedState) as {
      tiles?: TileRecord[];
      storage?: StorageRecord[];
      theme?: ThemeName;
    };
  } catch {
    return null;
  }
}

export const useDesktopStore = defineStore('desktop', {
  state: function () {
    const savedState = readSavedState();

    return {
      tiles: savedState?.tiles ?? starterTiles,
      storage: savedState?.storage ?? starterStorage,
      theme: savedState?.theme ?? ('nocturne' as ThemeName),
      settingsOpen: false,
      toastMessage: '',
    };
  },

  actions: {
    persist() {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          tiles: this.tiles,
          storage: this.storage,
          theme: this.theme,
        }),
      );
    },

    toggleTheme() {
      this.theme = this.theme === 'nocturne' ? 'wine' : 'nocturne';
      this.persist();
      this.notify(this.theme === 'wine' ? '已切换至血色暮光' : '已切换至午夜石厅');
    },

    removeTile(tileId: string) {
      this.tiles = this.tiles.filter(function (tile) {
        return tile.id !== tileId;
      });
      this.persist();
      this.notify('磁贴已从舞台移除');
    },

    addTile() {
      const nextNumber = this.tiles.length + 1;
      this.tiles.push({
        id: `tile-new-${Date.now()}`,
        title: `新建磁贴 ${nextNumber}`,
        subtitle: 'A PLACE FOR YOUR THOUGHTS',
        kind: 'app',
        size: 'medium',
        glyph: '✦',
        tone: 'gold',
      });
      this.persist();
      this.notify('新磁贴已加入舞台');
    },

    addStorage() {
      this.storage.push({
        id: `storage-new-${Date.now()}`,
        title: '新收纳盒',
        subtitle: 'EMPTY · READY TO GATHER',
        glyph: '▧',
        tone: 'gold',
      });
      this.persist();
      this.notify('新收纳盒已创建，原文件不会被移动');
    },

    notify(message: string) {
      this.toastMessage = message;
      window.setTimeout(() => {
        this.toastMessage = '';
      }, 2400);
    },
  },
});
