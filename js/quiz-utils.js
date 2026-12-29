/**
 * @file quiz-utils.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 抽题、拼音选项和写字闯关易混拼音
 * @updateTime 2026-12-29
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

  const TONE_CHARS = {
    ā: { letter: 'a', tone: 1 },
    á: { letter: 'a', tone: 2 },
    ǎ: { letter: 'a', tone: 3 },
    à: { letter: 'a', tone: 4 },
    ē: { letter: 'e', tone: 1 },
    é: { letter: 'e', tone: 2 },
    ě: { letter: 'e', tone: 3 },
    è: { letter: 'e', tone: 4 },
    ī: { letter: 'i', tone: 1 },
    í: { letter: 'i', tone: 2 },
    ǐ: { letter: 'i', tone: 3 },
    ì: { letter: 'i', tone: 4 },
    ō: { letter: 'o', tone: 1 },
    ó: { letter: 'o', tone: 2 },
    ǒ: { letter: 'o', tone: 3 },
    ò: { letter: 'o', tone: 4 },
    ū: { letter: 'u', tone: 1 },
    ú: { letter: 'u', tone: 2 },
    ǔ: { letter: 'u', tone: 3 },
    ù: { letter: 'u', tone: 4 },
    ǖ: { letter: 'ü', tone: 1 },
    ǘ: { letter: 'ü', tone: 2 },
    ǚ: { letter: 'ü', tone: 3 },
    ǜ: { letter: 'ü', tone: 4 }
  };
  const TONE_MARKS = {
    a: ['a', 'ā', 'á', 'ǎ', 'à'],
    o: ['o', 'ō', 'ó', 'ǒ', 'ò'],
    e: ['e', 'ē', 'é', 'ě', 'è'],
    i: ['i', 'ī', 'í', 'ǐ', 'ì'],
    u: ['u', 'ū', 'ú', 'ǔ', 'ù'],
    ü: ['ü', 'ǖ', 'ǘ', 'ǚ', 'ǜ']
  };
  const NASAL_PAIRS = [
    ['iang', 'ian'],
    ['uang', 'uan'],
    ['ang', 'an'],
    ['eng', 'en'],
    ['ing', 'in']
  ];

  /**
   * 拆出不带调拼音和声调
   */
  function parsePinyin(pinyin) {
    let tone = 0;
    let base = '';
    String(pinyin || '')
      .split('')
      .forEach(function (ch) {
        const mapped = TONE_CHARS[ch];
        if (mapped) {
          base += mapped.letter;
          tone = mapped.tone;
          return;
        }
        base += ch;
      });
    return { base: base, tone: tone };
  }

  /**
   * 找到该标调的字母位置
   */
  function toneIndex(base) {
    if (base.indexOf('a') >= 0) {
      return base.indexOf('a');
    }
    if (base.indexOf('e') >= 0) {
      return base.indexOf('e');
    }
    if (base.indexOf('ou') >= 0) {
      return base.indexOf('o');
    }
    let found = -1;
    for (let i = 0; i < base.length; i += 1) {
      if ('iouü'.indexOf(base.charAt(i)) >= 0) {
        found = i;
      }
    }
    return found;
  }

  /**
   * 给不带调拼音加上指定声调
   */
  function applyTone(base, tone) {
    if (!tone) {
      return base;
    }
    const index = toneIndex(base);
    if (index < 0) {
      return base;
    }
    const letter = base.charAt(index);
    return base.slice(0, index) + TONE_MARKS[letter][tone] + base.slice(index + 1);
  }

  /**
   * 生成前后鼻音对调后的拼音
   */
  function swapNasal(answer) {
    const parsed = parsePinyin(answer);
    for (let i = 0; i < NASAL_PAIRS.length; i += 1) {
      const back = NASAL_PAIRS[i][0];
      const front = NASAL_PAIRS[i][1];
      if (parsed.base.slice(-back.length) === back) {
        return applyTone(parsed.base.slice(0, -back.length) + front, parsed.tone);
      }
      if (parsed.base.slice(-front.length) === front) {
        return applyTone(parsed.base.slice(0, -front.length) + back, parsed.tone);
      }
    }
    return '';
  }

  /**
   * 把干扰项放进列表，避免重复和正确答案
   */
  function pushDistractor(list, answer, value) {
    if (value && value !== answer && list.indexOf(value) === -1) {
      list.push(value);
    }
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

  /**
   * 写字闯关用的易混拼音：换调、鼻音，不够再补普通拼音
   */
  function buildHardPinyinOptions(answer, pool, size) {
    const optionSize = size || 4;
    const parsed = parsePinyin(answer);
    const distractors = [];
    pushDistractor(distractors, answer, swapNasal(answer));
    [1, 2, 3, 4].forEach(function (tone) {
      if (parsed.tone && tone !== parsed.tone) {
        pushDistractor(distractors, answer, applyTone(parsed.base, tone));
      }
    });
    const uniquePool = [];
    (pool || []).forEach(function (item) {
      pushDistractor(uniquePool, answer, item);
    });
    pickRandom(uniquePool, uniquePool.length).forEach(function (item) {
      if (distractors.length < optionSize - 1) {
        pushDistractor(distractors, answer, item);
      }
    });
    return pickRandom([answer].concat(distractors.slice(0, optionSize - 1)), optionSize);
  }

  return {
    pickRandom: pickRandom,
    buildPinyinOptions: buildPinyinOptions,
    buildHardPinyinOptions: buildHardPinyinOptions
  };
});
