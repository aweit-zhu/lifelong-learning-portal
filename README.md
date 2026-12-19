# 終身學習平台 Demo

推廣教育單位使用的線上學習平台前端原型。學員可以瀏覽與報名課程、追蹤學習進度、送出申請並查看結業證書，介面支援 5 種語言，方便服務外籍學員。

> 這個專案原本是接案提案階段製作的原型，讓客戶在簽約前就能實際操作、確認需求。案子後來沒有成立，所以改成個人作品公開。畫面上的課程與使用者資料**都是虛構的**。

**線上 Demo：** https://aweit-zhu.github.io/lifelong-learning-portal/

![首頁](docs/home.png)

## 功能

| 頁面 | 說明 |
| --- | --- |
| 首頁 | 輪播橫幅、熱門推薦、精選課程、猜你喜歡；依螢幕寬度自動調整每列的課程數 |
| 學習中心 | 我的課程，可以依全部／指派／已報名篩選，並且分頁 |
| 報名課程 | 依課程分類瀏覽，從頂部選單的分類直接進入 |
| 個人中心 | 學習紀錄（ECharts 圖表）、我的申請、我的審核、我的證書 |
| 多語系 | 繁體中文、简体中文、English、Tiếng Việt、ไทย，切換後會記住選擇 |

![學習中心](docs/learn-center.png)

## 技術

- **Vue 3**（Composition API、`<script setup>`）＋ **TypeScript**
- **Quasar 2**（Vite）：UI 元件與響應式版面
- **Pinia**：狀態管理
- **vue-i18n**：多語系
- **ECharts**：學習紀錄圖表
- **ESLint ＋ Prettier ＋ vue-tsc**：程式碼品質與型別檢查
- **GitHub Actions**：推送到 `main` 時自動 build，並部署到 GitHub Pages

## 專案結構

```
src/
├── components/business/   # 業務元件：Header、Footer、課程卡片、分頁、頁籤
├── pages/
│   ├── IndexPage.vue      # 首頁
│   ├── LearnCenter/       # 學習中心
│   ├── LearnCourse/       # 報名課程
│   └── PersonCenter/      # 個人中心：紀錄、申請、審核、證書
├── mock/courses.ts        # 展示用的課程假資料
├── i18n/                  # 5 種語言的翻譯檔
├── stores/                # Pinia store
└── router/                # 路由（hash 模式，可以直接部署到靜態主機）
```

## 在本機執行

需要 Node.js 18 以上。

```bash
npm install
npm run dev      # 開發模式：http://localhost:9000
npm run build    # 正式版輸出到 dist/spa
```

## 作者

朱偉誌（阿偉）｜資深 Java 全端工程師，專做製造業與零售業的企業系統：ERP 報表、PLM 整合、流程自動化。

- GitHub：[@aweit-zhu](https://github.com/aweit-zhu)
- 技術部落格：https://aweit-zhu.github.io
