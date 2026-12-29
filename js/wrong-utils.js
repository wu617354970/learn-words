/**
 * @file wrong-utils.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-29
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 错题库进出规则：错满 2 次进入，连续对 3 次移出
 * @updateTime 2026-12-29
 */

(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.FD_WRONG_UTILS = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const ENTER_WRONG = 2;
  const EXIT_RIGHT = 3;

  /**
   * 把数据库字段或内存字段统一成同一套状态
   */
  function readState(current) {
    if (!current) {
      return {
        wrongCount: 0,
        rightStreak: 0,
        mastered: false
      };
    }
    return {
      wrongCount:
        Number(current.wrongCount != null ? current.wrongCount : current.wrong_count) || 0,
      rightStreak:
        Number(current.rightStreak != null ? current.rightStreak : current.right_streak) || 0,
      mastered: Boolean(Number(current.mastered))
    };
  }

  /**
   * 判断这个字当前是否出现在错题库列表中
   */
  function isListed(item) {
    const state = readState(item);
    return !state.mastered && state.wrongCount >= ENTER_WRONG;
  }

  /**
   * 按一次对错计算下一状态
   */
  function nextState(current, allCorrect) {
    const state = readState(current);
    if (!allCorrect) {
      return {
        wrongCount: state.mastered ? 1 : state.wrongCount + 1,
        rightStreak: 0,
        mastered: false
      };
    }
    if (!isListed(state)) {
      return state;
    }
    const rightStreak = state.rightStreak + 1;
    if (rightStreak >= EXIT_RIGHT) {
      return {
        wrongCount: 0,
        rightStreak: 0,
        mastered: true
      };
    }
    return {
      wrongCount: state.wrongCount,
      rightStreak: rightStreak,
      mastered: false
    };
  }

  /**
   * 过滤出当前应显示的错题
   */
  function listedItems(rows) {
    return (rows || []).filter(function (item) {
      return isListed(item);
    });
  }

  /**
   * 判断一组字里是否还有错题库中的字
   */
  function groupHasListedWrong(chars, wrongRows) {
    const listed = {};
    listedItems(wrongRows).forEach(function (item) {
      listed[item.char_text || item.char] = true;
    });
    return (chars || []).some(function (item) {
      return Boolean(listed[item.char || item.char_text]);
    });
  }

  return {
    ENTER_WRONG: ENTER_WRONG,
    EXIT_RIGHT: EXIT_RIGHT,
    isListed: isListed,
    nextState: nextState,
    listedItems: listedItems,
    groupHasListedWrong: groupHasListedWrong
  };
});
