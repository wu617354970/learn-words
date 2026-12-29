/**
 * @file practice.test.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-29
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 校验练习分组、星星评级和完成记录汇总
 * @updateTime 2026-12-29
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const charData = require('../js/data-chars.js');
const practice = require('../js/practice-utils.js');

test('识字表按 25 字分成 12 组', () => {
  const groups = practice.buildGroups(charData.getLiteracyList());
  assert.equal(groups.length, 12);
  assert.equal(groups[0].chars.length, 25);
  assert.equal(groups[0].chars[0].char, '天');
  assert.equal(groups[11].chars.length, 5);
});

test('写字表按 25 字分成 4 组', () => {
  const groups = practice.buildGroups(charData.getWritingList());
  assert.equal(groups.length, 4);
  assert.equal(groups[0].chars.length, 25);
  assert.equal(groups[3].chars.length, 25);
});

test('默写按识字表 25 字分成 12 组', () => {
  const groups = practice.buildGroups(charData.getLiteracyList());
  const total = groups.reduce((sum, group) => sum + group.chars.length, 0);
  assert.equal(groups.length, 12);
  assert.equal(groups[0].chars.length, 25);
  assert.equal(groups[11].chars.length, 5);
  assert.equal(total, 280);
});

test('按正确率给出 1 到 5 星', () => {
  assert.equal(practice.starsOf(1), 5);
  assert.equal(practice.starsOf(0.9), 5);
  assert.equal(practice.starsOf(0.8), 4);
  assert.equal(practice.starsOf(0.6), 3);
  assert.equal(practice.starsOf(0.4), 2);
  assert.equal(practice.starsOf(0.39), 1);
});

test('结束页给出鼓励和小提示', () => {
  assert.equal(practice.cheerOf(5), '你很棒');
  assert.equal(practice.cheerOf(4), '真不错');
  assert.equal(practice.cheerOf(3), '继续加油');
  assert.equal(practice.cheerOf(2), '再练一次会更好');
  assert.equal(practice.tipOf(1), '可以试试下一组');
  assert.equal(practice.tipOf(0.8), '先把错题再认一遍');
});

test('同一组只保留最好星星和最好正确率', () => {
  const summary = practice.summarize([
    { module: 'quiz', group_no: 3, stars: 3, accuracy: 0.6, correct_count: 15, total: 25 },
    { module: 'quiz', group_no: 3, stars: 5, accuracy: 0.92, correct_count: 23, total: 25 },
    { module: 'dictation', group_no: 1, stars: 4, accuracy: 0.8, correct_count: 20, total: 25 }
  ]);
  assert.equal(summary.quiz.doneCount, 1);
  assert.equal(summary.quiz.groups[3].bestStars, 5);
  assert.equal(summary.quiz.groups[3].bestAccuracy, 0.92);
  assert.equal(summary.dictation.doneCount, 1);
  assert.equal(summary.review.doneCount, 0);
});
