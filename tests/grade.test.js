/**
 * @file grade.test.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 校验手写识别结果判分
 * @updateTime 2026-12-28
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const grade = require('../server/grade.js');

test('识别结果等于目标字时判对', () => {
  assert.equal(grade.isRecognizedMatch('天', '天'), true);
});

test('识别结果包含目标字时判对', () => {
  assert.equal(grade.isRecognizedMatch('天', '天 '), true);
});

test('识别成其他字时判错', () => {
  assert.equal(grade.isRecognizedMatch('天', '夫'), false);
});

test('空识别结果判错', () => {
  assert.equal(grade.isRecognizedMatch('天', ''), false);
});
