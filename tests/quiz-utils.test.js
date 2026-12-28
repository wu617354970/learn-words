/**
 * @file quiz-utils.test.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 校验抽题和拼音选项
 * @updateTime 2026-12-28
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const quizUtils = require('../js/quiz-utils.js');

test('随机抽取 100 个不重复汉字', () => {
  const source = [];
  for (let i = 0; i < 120; i += 1) {
    source.push({ char: String(i), pinyin: 'a' + i });
  }
  const picked = quizUtils.pickRandom(source, 100);
  const unique = new Set(picked.map((item) => item.char));
  assert.equal(picked.length, 100);
  assert.equal(unique.size, 100);
});

test('拼音选项包含正确答案且数量固定', () => {
  const pool = ['tiān', 'dì', 'rén', 'nǐ', 'wǒ', 'tā'];
  const options = quizUtils.buildPinyinOptions('tiān', pool, 4);
  assert.equal(options.length, 4);
  assert.equal(options.indexOf('tiān') >= 0, true);
  assert.equal(new Set(options).size, 4);
});
