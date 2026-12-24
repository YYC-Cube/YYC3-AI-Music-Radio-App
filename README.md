# AI 音乐电台 — YYC3-AI-Music-Radio-App

![YYC³ Family Banner](public/yyc3-family.png)

![YYC³ Music Banner](public/yyc3-dong-music.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-AI-Music-Radio-App/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-AI-Music-Radio-App/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-0.0.1-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-91%25-brightgreen)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

浏览器端「AI 音乐电台」原型：与 AI DJ 对话点歌、心情电台、音乐库管理与播放器，中文界面。基于 React 18 + react-router 7 + Vite 6 + Tailwind CSS 4，纯本地运行（AI 回复为本地模拟，不调用外部服务）。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **四页路由**（`src/app/routes.tsx`）：`/` 首页（心情电台）、`/chat` AI DJ 对话、`/library` 音乐库、`/settings` 设置，由 `Layout` 布局承载。
- **AI DJ 对话**（`src/app/pages/Chat.tsx`，169 行）：消息流 UI 与本地模拟回复（`setTimeout` 随机回复池），无外部 AI 调用。
- **全局播放器**（`src/app/components/Player.tsx`）：当前曲目、播放/暂停、进度条联动，常驻布局底部。
- **侧边栏导航**（`Sidebar.tsx`）与 Home/Library/Settings 页面：心情网格、曲目列表与偏好设置。
- **交互反馈**：`sonner` Toaster 右上角通知。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html → src/main.tsx 入口"] --> B["App: RouterProvider + Toaster"]
    B --> C["Layout（Sidebar + Player）"]
    C --> D["Home 心情电台"]
    C --> E["Chat AI DJ 对话"]
    C --> F["Library 音乐库"]
    C --> G["Settings 设置"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`） |
| `src/main.tsx` | React 应用入口（StrictMode） |
| `src/app/routes.tsx` | react-router 7 浏览器路由定义 |
| `src/app/pages/` | Home / Chat / Library / Settings 四页面 |
| `src/app/components/` | Layout / Sidebar / Player / figma 组件与 ui 组件库 |
| `src/lib/utils.ts` | 工具函数（cn 类名合并等） |
| `src/styles/` | Tailwind CSS 4 样式 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 纯浏览器本地原型：无账号、无上传、无追踪与遥测。
- “AI DJ”对话为本地模拟回复，不调用任何外部 AI 服务，数据不出设备。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-ai-music-radio-app/README.md) · [架构说明](./docs/yyc3-ai-music-radio-app/yyc3-ai-music-radio-app-架构说明.md) · [快速开始与构建测试](./docs/yyc3-ai-music-radio-app/yyc3-ai-music-radio-app-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-ai-music-radio-app/yyc3-ai-music-radio-app-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

A browser-based "AI Music Radio" prototype: chat with the AI DJ to request songs, mood radio, library management and a global player, with a Chinese UI. Built with React 18, react-router 7, Vite 6 and Tailwind CSS 4, fully local (AI replies are locally simulated; no external services). Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **Four routed pages** (`src/app/routes.tsx`): `/` Home (mood radio), `/chat` AI DJ chat, `/library` library, `/settings` settings, hosted by `Layout`.
- **AI DJ chat** (`src/app/pages/Chat.tsx`, 169 lines): message-stream UI with locally simulated replies (`setTimeout` random pool); no external AI calls.
- **Global player** (`src/app/components/Player.tsx`): current track, play/pause, progress binding, docked at the layout bottom.
- **Sidebar navigation** (`Sidebar.tsx`) plus Home/Library/Settings pages: mood grid, track list and preferences.
- **Interaction feedback**: `sonner` Toaster top-right notifications.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html → src/main.tsx entry"] --> B["App: RouterProvider + Toaster"]
    B --> C["Layout (Sidebar + Player)"]
    C --> D["Home mood radio"]
    C --> E["Chat AI DJ"]
    C --> F["Library"]
    C --> G["Settings"]
```

### Security / Privacy

- Fully local browser prototype: no accounts, no uploads, no tracking or telemetry.
- The "AI DJ" chat replies are locally simulated — no external AI service is called and no data leaves the device.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
