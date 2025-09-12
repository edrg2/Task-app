# SPA Task App 任務管理系統

[**https://edrg2.github.io/Task-app/**](https://edrg2.github.io/Task-app/)
[![CI/CD Pipeline](https://github.com/edrg2/Task-app/actions/workflows/ci.yml/badge.svg)](https://github.com/edrg2/Task-app/actions)

一個中大型的任務管理應用專案，支援 RWD 行動優先設計，目前進展至 Demo 階段，能夠於 GitHub Page 部署並進行展示。

---

## ✨ 已完成部分

- **模擬專案開發流程**:
  - **Git 分支管理**: 以 `git switch` 建立功能分支，完成測試後再合併至 main，確保程式碼穩定與可追溯性。
  - **Vitest 測試**: 撰寫對應的單元測試與整合測試，提高程式的正確性與可維護性。
- **RWD 行動優先設計**: 以手機版為核心，並支援基本 Desktop Layout。
- **Router 導頁結構**: 完成主要路由切換，並能正確隨裝置切換而對焦。
- **任務容器展示**: 可正確渲染任務清單與屬性內容。
- **Mobile 任務詳情面板**: 支援點擊展開，能進行編輯與即時使用者回饋。

## 📌 已完成部分展示

<img src="/assets/mobile.png" width="360" /><img src="/assets/desktop.png" width="480" />

以 RWD 行動優先設計製作各 layout 布局，並實現路由分頁切換與正確對焦。

<img src="/assets/mobile-detail.png" width="360" />

任務編輯系統，能夠瀏覽任務詳情並即時編輯，實作即時驗證與使用者回饋。

## 🔨 進度規劃

### ⏳ 準備與進行中

- **登入 / 註冊頁**: 即將在 iThome 鐵人賽參賽
- **新增任務功能**
- **Firebase 整合，將任務與帳戶寫入 Database**
- **Desktop 任務詳情面板**

### 📅 未來規劃

- **帳戶協作系統（多人共享專案）**
- **D3.js 帳戶資訊分析面板**
- **可拖曳化的排程日曆**
- **番茄鐘設計**
