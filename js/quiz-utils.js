/**
 * @file quiz-utils.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 抽题、拼音选项等前端共用方法
 * @updateTime 2026-12-28
 */

(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.FD_QUIZ_UTILS = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  /**
   * 从数组中随机抽取指定数量且不重复的项
   */
  function pickRandom(list, count) {
    const copied = list.slice();
    for (let i = copied.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = copied[i];
      copied[i] = copied[j];
      copied[j] = temp;
    }
    return copied.slice(0, Math.min(count, copied.length));
  }

  /**
   * 生成带正确答案的拼音选项
   */
  function buildPinyinOptions(answer, pool, size) {
    const optionSize = size || 4;
    const uniquePool = [];
    pool.forEach(function (item) {
      if (item && uniquePool.indexOf(item) === -1 && item !== answer) {
        uniquePool.push(item);
      }
    });
    const distractors = pickRandom(uniquePool, optionSize - 1);
    return pickRandom([answer].concat(distractors), optionSize);
  }

  return {
    pickRandom: pickRandom,
    buildPinyinOptions: buildPinyinOptions
  };
});
