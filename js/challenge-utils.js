/**
 * @file challenge-utils.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-29
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 闯关分组、限时、结算、鼓励提示和楼层解锁
 * @updateTime 2026-12-29
 */

(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.FD_CHALLENGE_UTILS = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const LEVEL_SIZE = 20;
  const PASS_RATE = 0.8;
  const TIME_LIMITS = {
    listen: { easy: 240, basic: 180, hard: 120 },
    write: { easy: 480, basic: 360, hard: 240 }
  };

  /**
   * 按课本顺序把识字表切成每关 20 字
   */
  function buildLevels(list) {
    const levels = [];
    const source = list || [];
    for (let start = 0; start < source.length; start += LEVEL_SIZE) {
      const chars = source.slice(start, start + LEVEL_SIZE);
      const lessons = [];
      chars.forEach(function (item) {
        if (item.lesson && lessons.indexOf(item.lesson) === -1) {
          lessons.push(item.lesson);
        }
      });
      levels.push({
        level: levels.length + 1,
        chars: chars,
        lessonLabel: lessons.join('、')
      });
    }
    return levels;
  }

  /**
   * 读取某种模式和难度的限时秒数
   */
  function getTimeLimit(mode, difficulty) {
    const modeLimits = TIME_LIMITS[mode] || {};
    return modeLimits[difficulty] || 0;
  }

  /**
   * 按 20 题结算，超时或中途退出都不通过
   */
  function settle(input) {
    const total = input.total || LEVEL_SIZE;
    const correctCount = input.correctCount || 0;
    const accuracy = total ? correctCount / total : 0;
    const passed = !input.timedOut && !input.abandoned && accuracy >= PASS_RATE;
    return {
      correctCount: correctCount,
      total: total,
      accuracy: accuracy,
      passed: passed,
      timedOut: Boolean(input.timedOut)
    };
  }

  /**
   * 把秒数写成孩子能读的分秒
   */
  function formatElapsed(totalSeconds) {
    const safe = Math.max(0, Number(totalSeconds) || 0);
    const minutes = Math.floor(safe / 60);
    const seconds = safe % 60;
    return minutes + '分' + seconds + '秒';
  }

  /**
   * 按结果选择一句鼓励话
   */
  function cheer(settled, flags) {
    const input = settled || {};
    const status = flags || {};
    if (input.passed) {
      return { tone: 'pass', popup: '你很棒' };
    }
    const oneShort = Number(input.correctCount) === 15;
    const timeShort = Boolean(status.timedOut) && Number(input.accuracy) >= PASS_RATE;
    if (!status.abandoned && (oneShort || timeShort)) {
      return { tone: 'close', popup: '很遗憾，就差一点了' };
    }
    return { tone: 'fail', popup: '请再接再厉' };
  }

  /**
   * 汇总某个模式已经连续通过到第几关
   */
  function passedMaxOf(levelMap) {
    let passedMax = 0;
    while (levelMap[passedMax + 1] && levelMap[passedMax + 1].passed) {
      passedMax += 1;
    }
    return passedMax;
  }

  /**
   * 把闯关记录汇总成两种模式的楼层成绩
   */
  function summarize(records) {
    const buckets = { listen: {}, write: {} };
    (records || []).forEach(function (record) {
      const mode = record.mode;
      if (!buckets[mode]) {
        return;
      }
      const level = Number(record.level_no || record.levelNo);
      const current = buckets[mode][level] || {
        level: level,
        passed: false,
        bestAccuracy: 0,
        bestSeconds: null
      };
      const accuracy = Number(record.accuracy);
      const elapsed = Number(record.elapsed_seconds || record.elapsedSeconds);
      const passed = Boolean(record.passed);
      if (accuracy > current.bestAccuracy) {
        current.bestAccuracy = accuracy;
      }
      if (passed) {
        current.passed = true;
        if (current.bestSeconds === null || elapsed < current.bestSeconds) {
          current.bestSeconds = elapsed;
        }
      }
      buckets[mode][level] = current;
    });

    function pack(mode) {
      const levels = Object.keys(buckets[mode])
        .map(function (key) {
          return Number(key);
        })
        .sort(function (left, right) {
          return left - right;
        })
        .map(function (level) {
          return buckets[mode][level];
        });
      return {
        passedMax: passedMaxOf(buckets[mode]),
        levels: levels
      };
    }

    return {
      listen: pack('listen'),
      write: pack('write')
    };
  }

  /**
   * 人工判断只决定汉字，整题仍要拼音也对
   */
  function judgeWrite(input) {
    const pinyinCorrect = input.selectedPinyin === input.answerPinyin;
    const charCorrect = input.manual === 'right';
    return {
      charCorrect: charCorrect,
      pinyinCorrect: pinyinCorrect,
      correct: charCorrect && pinyinCorrect,
      usedManual: input.manual === 'right' || input.manual === 'wrong'
    };
  }

  /**
   * 第 1 关默认开放，之后只能进入已通过关卡的下一关
   */
  function isUnlocked(passedMax, level) {
    return level >= 1 && level <= Number(passedMax || 0) + 1;
  }

  return {
    LEVEL_SIZE: LEVEL_SIZE,
    PASS_RATE: PASS_RATE,
    buildLevels: buildLevels,
    getTimeLimit: getTimeLimit,
    settle: settle,
    formatElapsed: formatElapsed,
    cheer: cheer,
    judgeWrite: judgeWrite,
    summarize: summarize,
    isUnlocked: isUnlocked
  };
});
