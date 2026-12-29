/**
 * @file challenge.test.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-29
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 校验闯关分组、限时、过关、鼓励提示、人工判断和楼层解锁
 * @updateTime 2026-12-29
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const charData = require('../js/data-chars.js');
const challenge = require('../js/challenge-utils.js');

test('识字表按 20 字分成 14 关', () => {
  const levels = challenge.buildLevels(charData.getLiteracyList());
  assert.equal(levels.length, 14);
  assert.equal(levels[0].chars.length, 20);
  assert.equal(levels[0].chars[0].char, '天');
  assert.equal(levels[13].chars[19].char, charData.getLiteracyList()[279].char);
});

test('听音选字和写字闯关使用不同限时', () => {
  assert.equal(challenge.getTimeLimit('listen', 'easy'), 240);
  assert.equal(challenge.getTimeLimit('listen', 'basic'), 180);
  assert.equal(challenge.getTimeLimit('listen', 'hard'), 120);
  assert.equal(challenge.getTimeLimit('write', 'easy'), 480);
  assert.equal(challenge.getTimeLimit('write', 'basic'), 360);
  assert.equal(challenge.getTimeLimit('write', 'hard'), 240);
});

test('正确率达到 80% 且未超时才通过', () => {
  assert.equal(challenge.settle({ correctCount: 16, total: 20, timedOut: false }).passed, true);
  assert.equal(challenge.settle({ correctCount: 15, total: 20, timedOut: false }).passed, false);
  assert.equal(challenge.settle({ correctCount: 20, total: 20, timedOut: true }).passed, false);
});

test('中途返回记失败', () => {
  const result = challenge.settle({
    correctCount: 20,
    total: 20,
    timedOut: false,
    abandoned: true
  });
  assert.equal(result.passed, false);
  assert.equal(result.accuracy, 1);
});

test('通过时鼓励你很棒，差一点和失败用不同提示', () => {
  assert.equal(
    challenge.cheer({ correctCount: 16, total: 20, accuracy: 0.8, passed: true }, {}).popup,
    '你很棒'
  );
  assert.equal(
    challenge.cheer(
      { correctCount: 15, total: 20, accuracy: 0.75, passed: false },
      { timedOut: false, abandoned: false }
    ).popup,
    '很遗憾，就差一点了'
  );
  assert.equal(
    challenge.cheer(
      { correctCount: 16, total: 20, accuracy: 0.8, passed: false },
      { timedOut: true, abandoned: false }
    ).popup,
    '很遗憾，就差一点了'
  );
  assert.equal(
    challenge.cheer(
      { correctCount: 10, total: 20, accuracy: 0.5, passed: false },
      { timedOut: false, abandoned: false }
    ).popup,
    '请再接再厉'
  );
  assert.equal(
    challenge.cheer(
      { correctCount: 15, total: 20, accuracy: 0.75, passed: false },
      { timedOut: false, abandoned: true }
    ).popup,
    '请再接再厉'
  );
});

test('闯关用时显示成分秒', () => {
  assert.equal(challenge.formatElapsed(40), '0分40秒');
  assert.equal(challenge.formatElapsed(125), '2分5秒');
});

test('未做完的题按 20 题计算正确率', () => {
  const result = challenge.settle({ correctCount: 10, total: 20, timedOut: true });
  assert.equal(result.accuracy, 0.5);
  assert.equal(result.passed, false);
});

test('人工判断只决定汉字，拼音仍要选对', () => {
  assert.equal(
    challenge.judgeWrite({
      selectedPinyin: 'tiān',
      answerPinyin: 'tiān',
      manual: 'right'
    }).correct,
    true
  );
  assert.equal(
    challenge.judgeWrite({
      selectedPinyin: 'tián',
      answerPinyin: 'tiān',
      manual: 'right'
    }).correct,
    false
  );
  assert.equal(
    challenge.judgeWrite({
      selectedPinyin: 'tiān',
      answerPinyin: 'tiān',
      manual: 'wrong'
    }).correct,
    false
  );
  assert.equal(
    challenge.judgeWrite({
      selectedPinyin: 'tiān',
      answerPinyin: 'tiān',
      manual: 'right'
    }).usedManual,
    true
  );
});

test('通过前一关后才解锁下一关', () => {
  const summary = challenge.summarize([
    { mode: 'listen', level_no: 1, passed: 1, accuracy: 0.8, elapsed_seconds: 90 },
    { mode: 'listen', level_no: 1, passed: 1, accuracy: 1, elapsed_seconds: 70 },
    { mode: 'write', level_no: 1, passed: 0, accuracy: 0.4, elapsed_seconds: 100 }
  ]);
  assert.equal(summary.listen.passedMax, 1);
  assert.equal(summary.listen.levels[0].bestAccuracy, 1);
  assert.equal(summary.listen.levels[0].bestSeconds, 70);
  assert.equal(challenge.isUnlocked(summary.listen.passedMax, 1), true);
  assert.equal(challenge.isUnlocked(summary.listen.passedMax, 2), true);
  assert.equal(challenge.isUnlocked(summary.listen.passedMax, 3), false);
  assert.equal(summary.write.passedMax, 0);
  assert.equal(challenge.isUnlocked(summary.write.passedMax, 2), false);
});
