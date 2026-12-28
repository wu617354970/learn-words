/**
 * @file chars.test.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 校验一年级上册识字表和写字表数量
 * @updateTime 2026-12-28
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const charData = require('../js/data-chars.js');

test('识字表应为 280 个不重复汉字', () => {
  const literacy = charData.getLiteracyList();
  const unique = new Set(literacy.map((item) => item.char));
  assert.equal(literacy.length, 280);
  assert.equal(unique.size, 280);
});

test('写字表应为 100 个不重复汉字', () => {
  const writing = charData.getWritingList();
  const unique = new Set(writing.map((item) => item.char));
  assert.equal(writing.length, 100);
  assert.equal(unique.size, 100);
});

test('写字表中的字都应出现在识字表中', () => {
  const literacySet = new Set(charData.getLiteracyList().map((item) => item.char));
  charData.getWritingList().forEach((item) => {
    assert.equal(literacySet.has(item.char), true);
  });
});

test('每个字都应带拼音和课文信息', () => {
  charData.getLiteracyList().forEach((item) => {
    assert.equal(typeof item.char, 'string');
    assert.equal(item.char.length, 1);
    assert.equal(typeof item.pinyin, 'string');
    assert.ok(item.pinyin.length > 0);
    assert.equal(typeof item.lesson, 'string');
    assert.ok(item.lesson.length > 0);
  });
});
