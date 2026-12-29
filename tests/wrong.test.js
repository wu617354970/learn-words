/**
 * @file wrong.test.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-29
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 校验错题库进出规则和列表过滤
 * @updateTime 2026-12-29
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const wrongUtils = require('../js/wrong-utils.js');

test('错 1 次还不进入错题库', () => {
  const first = wrongUtils.nextState(null, false);
  assert.equal(first.wrongCount, 1);
  assert.equal(wrongUtils.isListed(first), false);
});

test('错满 2 次进入错题库', () => {
  const first = wrongUtils.nextState(null, false);
  const second = wrongUtils.nextState(first, false);
  assert.equal(second.wrongCount, 2);
  assert.equal(wrongUtils.isListed(second), true);
});

test('进入后连续对 2 次仍留在库里', () => {
  let state = wrongUtils.nextState(null, false);
  state = wrongUtils.nextState(state, false);
  state = wrongUtils.nextState(state, true);
  state = wrongUtils.nextState(state, true);
  assert.equal(state.rightStreak, 2);
  assert.equal(wrongUtils.isListed(state), true);
});

test('连续对满 3 次移出错题库', () => {
  let state = wrongUtils.nextState(null, false);
  state = wrongUtils.nextState(state, false);
  state = wrongUtils.nextState(state, true);
  state = wrongUtils.nextState(state, true);
  state = wrongUtils.nextState(state, true);
  assert.equal(wrongUtils.isListed(state), false);
  assert.equal(state.wrongCount, 0);
  assert.equal(state.mastered, true);
});

test('连续正确中再错一次会清零', () => {
  let state = wrongUtils.nextState(null, false);
  state = wrongUtils.nextState(state, false);
  state = wrongUtils.nextState(state, true);
  state = wrongUtils.nextState(state, true);
  state = wrongUtils.nextState(state, false);
  assert.equal(state.rightStreak, 0);
  assert.equal(state.wrongCount, 3);
  assert.equal(wrongUtils.isListed(state), true);
});

test('移出后再错满 2 次才重新进入', () => {
  let state = wrongUtils.nextState(null, false);
  state = wrongUtils.nextState(state, false);
  state = wrongUtils.nextState(state, true);
  state = wrongUtils.nextState(state, true);
  state = wrongUtils.nextState(state, true);
  state = wrongUtils.nextState(state, false);
  assert.equal(wrongUtils.isListed(state), false);
  state = wrongUtils.nextState(state, false);
  assert.equal(wrongUtils.isListed(state), true);
});

test('列表只保留已进入且未移出的字', () => {
  const rows = wrongUtils.listedItems([
    { char_text: '天', wrong_count: 1, mastered: 0 },
    { char_text: '地', wrong_count: 2, mastered: 0 },
    { char_text: '人', wrong_count: 3, mastered: 1 }
  ]);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].char_text, '地');
});
