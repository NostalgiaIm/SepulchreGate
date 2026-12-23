/**
 * 文件职责：启动 SepulchreGate 的 Vue 桌面舞台。
 *
 * 依赖：
 * - App.vue → 主舞台与交互
 * - styles/global.scss → 全局主题和基础排版
 *
 * 入口：
 * - Vue 应用挂载到 index.html 的 #app
 */

import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import './styles/global.scss';

const application = createApp(App);

application.use(createPinia());
application.mount('#app');
