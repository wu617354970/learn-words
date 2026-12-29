/**
 * @file practice-utils.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-29
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 练习分组、星星评级、鼓励提示和完成记录汇总
 * @updateTime 2026-12-29
 */

(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.FD_PRACTICE_UTILS = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const GROUP_SIZE = 25;
  const MODULES = ['quiz', 'dictation', 'review'];

  /**
   * 按课本顺序把字表切成每组 25 字
   */
  function buildGroups(list, size) {
    const groupSize = size || GROUP_SIZE;
    const source = list || [];
    const groups = [];
    for (let start = 0; start < source.length; start += groupSize) {
      const chars = source.slice(start, start + groupSize);
      groups.push({
        groupNo: groups.length + 1,
        chars: chars,
        label: chars[0].char + ' 到 ' + chars[chars.length - 1].char
      });
    }
    return groups;
  }

  /**
   * 按正确率给出 1 到 5 星
   */
  function starsOf(accuracy) {
    const rate = Number(accuracy) || 0;
    if (rate >= 0.9) {
      return 5;
    }
    if (rate >= 0.8) {
      return 4;
    }
    if (rate >= 0.6) {
      return 3;
    }
    if (rate >= 0.4) {
      return 2;
    }
    return 1;
  }

  /**
   * 按星星给出鼓励
   */
  function cheerOf(stars) {
    if (stars >= 5) {
      return '你很棒';
    }
    if (stars === 4) {
      return '真不错';
    }
    if (stars === 3) {
      return '继续加油';
    }
    return '再练一次会更好';
  }

  /**
   * 按正确率给出一句小提示
   */
  function tipOf(accuracy) {
    return Number(accuracy) >= 1 ? '可以试试下一组' : '先把错题再认一遍';
  }

  /**
   * 把星星显示成孩子能看懂的符号
   */
  function starText(stars) {
    const count = Math.max(0, Math.min(5, Number(stars) || 0));
    return new Array(count + 1).join('★') + new Array(6 - count).join('☆');
  }

  /**
   * 汇总三个模块各组最好成绩
   */
  function summarize(records) {
    const buckets = {
      quiz: {},
      dictation: {},
      review: {}
    };
    (records || []).forEach(function (record) {
      const moduleName = record.module;
      if (!buckets[moduleName]) {
        return;
      }
      const groupNo = Number(record.group_no || record.groupNo);
      const stars = Number(record.stars);
      const accuracy = Number(record.accuracy);
      const current = buckets[moduleName][groupNo] || {
        groupNo: groupNo,
        bestStars: 0,
        bestAccuracy: 0
      };
      if (stars > current.bestStars) {
        current.bestStars = stars;
      }
      if (accuracy > current.bestAccuracy) {
        current.bestAccuracy = accuracy;
      }
      buckets[moduleName][groupNo] = current;
    });

    function pack(moduleName) {
      const groups = buckets[moduleName];
      return {
        doneCount: Object.keys(groups).length,
        groups: groups
      };
    }

    return {
      quiz: pack('quiz'),
      dictation: pack('dictation'),
      review: pack('review')
    };
  }

  /**
   * 判断模块名是否可用
   */
  function isModule(name) {
    return MODULES.indexOf(name) >= 0;
  }

  return {
    GROUP_SIZE: GROUP_SIZE,
    buildGroups: buildGroups,
    starsOf: starsOf,
    cheerOf: cheerOf,
    tipOf: tipOf,
    starText: starText,
    summarize: summarize,
    isModule: isModule
  };
});
