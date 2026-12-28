# 一年级上册识字程序 Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 做出可部署的一年级上册识字网页，包含认字、默写、测试、错题库和复习。

**Architecture:** 前端用一个 `index.html` 引入多个 JS 模块。后端用 Node 提供少量 `/api` 接口，读写 MySQL，并转发腾讯云手写识别。Nginx 负责静态页和反向代理。

**Tech Stack:** HTML、CSS、原生 JS、Node.js、MySQL、yarn、腾讯云 OCR、汉字笔顺数据。

**Design:** `docs/plans/2026-12-28-learn-words-design.md`

**Notes:**
- 当前仓库还不是 git 仓库，计划中的 commit 步骤先跳过，等用户明确要求再提交。
- 代码遵循根目录 `.prettierrc`。
- JS/CSS 文件头按用户规范书写；注释单独成行。
- class 使用 `fd-` 前缀和 BEM。
- 依赖用 yarn 安装。
- 日志使用 `window.console`。

---

### Task 1: 项目骨架和测试脚本

**Files:**
- Create: `package.json`
- Create: `.gitignore`
- Create: `server/config.example.js`
- Create: `tests/chars.test.js`
- Create: `README.md`

**Step 1: Write the failing test**

在 `tests/chars.test.js` 中断言识字表 280、写字表 100。此时 `js/data-chars.js` 还不存在，测试应失败。

**Step 2: Run test to verify it fails**

Run: `node --test tests/chars.test.js`  
Expected: FAIL

**Step 3: Write minimal project files**

创建 `package.json`，脚本包含 `test`、`start`。创建示例配置，不写入真实密钥。

**Step 4: Keep the char test failing until Task 2**

骨架完成后，字表测试仍应失败，这是预期。

---

### Task 2: 录入字表

**Files:**
- Create: `js/data-chars.js`
- Test: `tests/chars.test.js`

**Step 1: Keep the failing test**

继续使用 Task 1 的数量断言。

**Step 2: Implement character data**

按 2024 修订版统编一年级上册录入识字表和写字表。每条包含汉字、拼音、课文、是否会写、其他读音。

**Step 3: Run tests**

Run: `node --test tests/chars.test.js`  
Expected: PASS，识字 280，写字 100，写字表汉字都出现在识字表中。

---

### Task 3: 纯函数工具和单测

**Files:**
- Create: `js/quiz-utils.js`
- Create: `server/grade.js`
- Create: `tests/quiz-utils.test.js`
- Create: `tests/grade.test.js`

**Step 1: Write failing tests**

覆盖：
- 随机抽取 100 个不重复汉字
- 拼音选项包含正确答案
- 识别结果与目标字比较

**Step 2: Run tests to verify fail**

Run: `node --test tests/quiz-utils.test.js tests/grade.test.js`  
Expected: FAIL

**Step 3: Implement minimal functions**

实现抽题、拼音选项、识别判分。

**Step 4: Run tests to verify pass**

Expected: PASS

---

### Task 4: MySQL 表和 Node 接口

**Files:**
- Create: `sql/schema.sql`
- Create: `server/db.js`
- Create: `server/ocr.js`
- Create: `server/index.js`
- Create: `tests/grade.test.js`

**Step 1: Write schema**

建立 `learn_words`、`fd_student`、`fd_progress`、`fd_wrong`。

**Step 2: Implement APIs**

- `POST /api/student`
- `GET /api/progress`
- `POST /api/progress`
- `POST /api/ocr`
- `GET /api/health`

无密钥时 `/api/ocr` 返回可降级标记，前端改为家长判分。

**Step 3: Verify health**

Run: `node server/index.js` 后访问 `/api/health`  
Expected: 返回服务状态。数据库未就绪时给出明确错误，不崩溃退出。

---

### Task 5: 前端页面和模块

**Files:**
- Create: `index.html`
- Create: `css/app.css`
- Create: `js/store.js`
- Create: `js/speech.js`
- Create: `js/stroke.js`
- Create: `js/recognize.js`
- Create: `js/dictation.js`
- Create: `js/quiz.js`
- Create: `js/wrongbook.js`
- Create: `js/review.js`
- Create: `js/app.js`
- Create: `readme.md`

**Step 1: Build page skeleton**

先做选名字和首页六个入口。

**Step 2: Implement modules**

按设计实现认字、默写、测试、错题库、复习。canvas 支持手机触摸书写。

**Step 3: Manual check**

本地打开页面，走通选名字、认字、默写拼音、测试抽题。

---

### Task 6: 使用说明和本地验收

**Files:**
- Modify: `README.md`
- Create: `docs/tencent-ocr.md`
- Create: `docs/deploy.md`

**Step 1: Write docs**

写清本地启动、MySQL 初始化、腾讯云免费识别申请、不开启后付费、服务器部署步骤。

**Step 2: Run automated tests**

Run: `yarn test`  
Expected: PASS

**Step 3: Browser verification**

用浏览器检查首页、认字、默写、测试、错题、复习。能连上本地服务时再检查接口。

**Step 4: Deploy later**

本地验收通过后，再按用户 Obsidian 中的服务器记录部署。本计划执行阶段先不改线上环境。
