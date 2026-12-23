/**
 * 文件职责：集中封装 Tauri 命令调用，浏览器预览可安全降级。
 *
 * 依赖：
 * - @tauri-apps/api/core → invoke IPC
 *
 * 入口：
 * - getSystemStatus() → 读取 Rust 核心的系统能力标记
 */

import { invoke, isTauri } from '@tauri-apps/api/core';

export interface SystemStatus {
  platform: string;
  nativeShell: boolean;
}

export async function getSystemStatus(): Promise<SystemStatus | null> {
  if (!isTauri()) return null;

  return invoke<SystemStatus>('get_system_status');
}
