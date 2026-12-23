<div align="center">

# SepulchreGate

### 面向 Windows 的哥特风格桌面圣所

一个受磁贴启发的氛围化桌面美化框架，包含可定制的暗色 Dock、桌面收纳，
以及边界清晰的原生系统集成层。

[English](README.md) · [简体中文](README.zh-CN.md)

<br />

![Vue 3](https://img.shields.io/badge/Vue-3-42b883?style=flat-square&logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tauri](https://img.shields.io/badge/Tauri-2-24c8db?style=flat-square&logo=tauri&logoColor=white)
![Rust](https://img.shields.io/badge/Rust-native%20core-b74135?style=flat-square&logo=rust&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-c9a84c?style=flat-square)

</div>

> [!NOTE]
> SepulchreGate 目前仍是项目框架和早期基础工程。哥特风格桌面界面可以通过
> 浏览器预览，原生任务栏美化和桌面嵌入仍在开发中。

## 项目简介

SepulchreGate 是一个面向 Windows 的哥特风格桌面美化框架，目标是把
Windows 10 风格磁贴的便利性、自定义暗色 Dock 和实用的桌面收纳结合起来。

当前仓库提供项目框架、视觉基础、前端交互原型，以及 Tauri/Rust 原生集成边界。
它目前还不是一个完整的桌面美化产品。

项目将视觉设计与操作系统集成分层处理。Vue 负责界面、主题和布局，Rust
与 Tauri 为原生 Windows 能力提供边界。系统集成功能会以独立、可恢复的模块逐步加入。

## 项目状态

| 范围 | 状态 | 当前内容 |
| --- | --- | --- |
| 项目框架 | 基础框架 | 已建立 Vue、TypeScript、SCSS、Tauri 和 Rust 的初始结构 |
| 桌面舞台 | 预览 | 哥特暗色画布与响应式磁贴布局 |
| 磁贴 | 预览 | 搜索、选中、添加和移除交互原型 |
| 桌面收纳 | 预览 | 不移动原文件的收纳盒记录 |
| 主题 | 预览 | 两套可以运行时切换的暗色配色 |
| 设置和 Dock | 预览 | 窗口内设置面板与自定义快捷启动栏 |
| Tauri 与 IPC | 基础框架 | 透明主舞台配置与类型化 Rust 状态命令 |
| Windows 任务栏 | 规划中 | 支持恢复系统状态的可选材质美化 |
| WorkerW 桌面嵌入 | 规划中 | 异步查找目标窗口的独立桌面嵌入 |

当前预览把磁贴、主题和收纳盒状态保存在浏览器本地存储中。原生设置持久化、
图标提取、栅格拖拽、文件扫描、任务栏效果和 WorkerW 嵌入尚未实现。

## 技术栈

- **前端：** Vue 3、TypeScript、Pinia、SCSS 和 Vite
- **桌面外壳：** Tauri 2 和 Rust
- **目标平台：** Windows
- **视觉方向：** 哥特建筑、石质暗色表面、克制的金色强调，以及易读的衬线字体

## 快速开始

### 环境要求

- Node.js 20 或更高版本，以及 npm
- 用于原生 Tauri 应用的 Rust stable
- Windows WebView2，以及用于原生构建的受支持 C++ 工具链

### 浏览器预览

```powershell
npm install
npm run dev
```

在终端显示的本地 Vite 地址打开浏览器即可。浏览器预览不需要启动 Tauri 外壳。

### Tauri 桌面开发

```powershell
npm run tauri dev
```

### 前端生产构建

```powershell
npm run build
```

## 仓库结构

```text
src/                         Vue 舞台、状态、IPC 封装和 SCSS 主题
src-tauri/                   Tauri 配置与 Rust 原生外壳
docs/ARCHITECTURE.md         运行边界与实现路线
```

## 设计原则

- 视觉决策放在前端，Windows API 调用放在 Rust 中。
- 原生命令使用类型化 IPC，未来的系统更新使用 Tauri 事件。
- 除非具体行为确实需要原生窗口，否则将次级界面元素保留在舞台窗口中。
- 桌面收纳只记录路径。整理时绝不移动或删除原文件。
- 原生视觉修改必须是可选的，并在应用退出时恢复系统状态。

## 开发路线

1. **P0 — 基础框架：** Tauri 舞台窗口、Vue 应用和类型化 IPC。
2. **P1 — 视觉系统：** 哥特设计 token、主题切换和精修桌面表面。
3. **P2 — 磁贴：** 磁贴记录、栅格编辑、图标处理和持久化。
4. **P3 — 桌面收纳：** 基于路径的收纳盒和贴边行为。
5. **P4 — Dock 与任务栏：** 自定义 Dock，以及可选的原生任务栏材质。
6. **P5 — 小组件：** 时钟、日历、系统信息和主题包。

详细模块边界和实现说明请参阅[架构文档](docs/ARCHITECTURE.md)。

## 参与贡献

欢迎提交 Issue 和 Pull Request。请保持修改范围清晰，遵循现有的可读代码规范，
并在提交修改时说明验证步骤。

## 许可证

SepulchreGate 使用 [MIT License](LICENSE) 开源协议。

---

<div align="center">
  为安静的夜晚与井然有序的桌面而生。
</div>
