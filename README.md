# 一年级识字

统编版语文一年级上册识字练习。包含认字、默写、测试、错题库、复习和闯关。

## 本地启动

1. 安装依赖：`yarn`
2. 复制 `server/config.example.js` 为 `server/config.js`，填写本机 MySQL 账号
3. 建库：`yarn init-db`
4. 启动：`yarn start`
5. 浏览器打开 `http://127.0.0.1:3780`

没有 MySQL 时，页面仍可练习，但进度可能无法保存。  
没有腾讯云密钥时，默写汉字改由家长判断对错。密钥可以在页面的「识别设置」里填写。

## 文档

- 概要设计：`docs/architecture/概要设计.md`
- 整体架构图：`docs/architecture/整体架构图.html`
- 设计：`docs/plans/2026-12-28-learn-words-design.md`
- 实现计划：`docs/plans/2026-12-28-learn-words.md`
- 闯关设计：`docs/plans/2026-12-29-challenge-game-design.md`
- 写字闯关加难：`docs/plans/2026-12-29-write-challenge-hard-pinyin-design.md`
- 练习分组：`docs/plans/2026-12-29-practice-groups-design.md`
- 默写全量和错题库：`docs/plans/2026-12-29-dictation-all-wrongbook-design.md`
- 腾讯云识别：`docs/tencent-ocr.md`
- 部署：`docs/deploy.md`
- 小白部署步骤：`docs/deploy-beginner.md`

## 页面模块

- `js/app.js`：启动和切换
- `js/char-list.js`：识字表全量列表
- `js/recognize.js`：认字
- `js/dictation.js`：按识字表分组默写，可重新播放当前字读音
- `js/quiz.js`：按组测试
- `js/wrongbook.js`：错题库，错满 2 次进入，连续对 3 次移出
- `js/review.js`：按组复习
- `js/practice.js`：选组和结束评价
- `js/settings.js`：识别设置
- `js/challenge.js`：闯关，听音选字和写字闯关各 14 关

## 测试

```bash
yarn test
```
