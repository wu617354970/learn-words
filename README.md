# 一年级识字

统编版语文一年级上册识字练习。包含认字、默写、测试、错题库和复习。

## 本地启动

1. 安装依赖：`yarn`
2. 复制 `server/config.example.js` 为 `server/config.js`，填写本机 MySQL 账号
3. 建库：`yarn init-db`
4. 启动：`yarn start`
5. 浏览器打开 `http://127.0.0.1:3780`

没有 MySQL 时，页面仍可练习，但进度可能无法保存。  
没有腾讯云密钥时，默写汉字改由家长判断对错。

## 文档

- 设计：`docs/plans/2026-12-28-learn-words-design.md`
- 实现计划：`docs/plans/2026-12-28-learn-words.md`
- 腾讯云识别：`docs/tencent-ocr.md`
- 部署：`docs/deploy.md`

## 页面模块

- `js/app.js`：启动和切换
- `js/recognize.js`：认字
- `js/dictation.js`：默写
- `js/quiz.js`：测试
- `js/wrongbook.js`：错题库
- `js/review.js`：复习

## 测试

```bash
yarn test
```
