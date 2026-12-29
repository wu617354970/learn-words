# 默写全量分组和错题库升级 Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 默写覆盖识字表 280 字并按组标记完成情况，错题库改为错满 2 次进入、连续对 3 次移出。

**Architecture:** 分组仍由 `practice-utils.js` 计算。默写改读识字表。错题进出规则放在 `wrong-utils.js`，浏览器和 Node 共用。服务端保存练习时按该规则更新 `fd_wrong`。

**Tech Stack:** HTML、CSS、原生 JavaScript、Node http、MySQL、node:test

---

### Task 1: 失败测试

**Files:**
- Create: `tests/wrong.test.js`
- Modify: `tests/practice.test.js`

**Step 1: Write the failing test**

覆盖默写 12 组、错 1 次不进库、错 2 次进库、连续对 3 次移出、中途再错清零。

**Step 2: Run test to verify it fails**

Run: `yarn test`  
Expected: FAIL，缺少 `js/wrong-utils.js`

**Step 3: Commit**

这次不提交。

### Task 2: 错题规则和默写分组

**Files:**
- Create: `js/wrong-utils.js`
- Modify: `js/practice.js`
- Modify: `js/wrongbook.js`
- Modify: `js/app.js`
- Modify: `index.html`
- Modify: `css/app.css`

**Step 1: Write minimal implementation**

实现错题进出、列表过滤、默写改识字表、选组标记和字块列表。

**Step 2: Run tests**

Run: `yarn test`  
Expected: PASS

**Step 3: Commit**

这次不提交。

### Task 3: 数据库和接口

**Files:**
- Modify: `sql/schema.sql`
- Modify: `scripts/init-db.js`
- Modify: `server/db.js`

**Step 1: Add right_streak and apply wrong-utils in savePractice**

**Step 2: Run `yarn init-db` and restart server**

**Step 3: Commit**

这次不提交。

### Task 4: 有头验收

打开本地页面，检查默写 12 组、完成标记、错题进出和换名字隔离。截图保存到 `D:\cursor`。
