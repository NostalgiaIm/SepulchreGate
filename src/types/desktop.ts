/**
 * 文件职责：定义舞台磁贴、主题与桌面收纳数据模型。
 *
 * 依赖：
 * - stores/desktop.ts → 读写这些类型
 *
 * 入口：
 * - TileRecord → 一个可摆放在舞台上的项目
 */

export type TileKind = 'app' | 'folder' | 'widget';

export type TileSize = 'small' | 'medium' | 'wide';

export interface TileRecord {
  id: string;
  title: string;
  subtitle: string;
  kind: TileKind;
  size: TileSize;
  glyph: string;
  tone: string;
  targetPath?: string;
}

export interface StorageRecord {
  id: string;
  title: string;
  subtitle: string;
  glyph: string;
  tone: string;
  targetPath?: string;
}

export type ThemeName = 'nocturne' | 'wine';
