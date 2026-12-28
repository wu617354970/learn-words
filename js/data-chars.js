/**
 * @file data-chars.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 统编版语文一年级上册识字表与写字表
 * @updateTime 2026-12-28
 */

(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.FD_CHAR_DATA = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const literacyList = [
  {
    "char": "天",
    "pinyin": "tiān",
    "extraPinyin": [],
    "lesson": "天地人",
    "writable": true
  },
  {
    "char": "地",
    "pinyin": "dì",
    "extraPinyin": [
      "de"
    ],
    "lesson": "天地人",
    "writable": false
  },
  {
    "char": "人",
    "pinyin": "rén",
    "extraPinyin": [],
    "lesson": "天地人",
    "writable": true
  },
  {
    "char": "你",
    "pinyin": "nǐ",
    "extraPinyin": [],
    "lesson": "天地人",
    "writable": true
  },
  {
    "char": "我",
    "pinyin": "wǒ",
    "extraPinyin": [],
    "lesson": "天地人",
    "writable": true
  },
  {
    "char": "他",
    "pinyin": "tā",
    "extraPinyin": [],
    "lesson": "天地人",
    "writable": false
  },
  {
    "char": "一",
    "pinyin": "yī",
    "extraPinyin": [],
    "lesson": "金木水火土",
    "writable": true
  },
  {
    "char": "二",
    "pinyin": "èr",
    "extraPinyin": [],
    "lesson": "金木水火土",
    "writable": true
  },
  {
    "char": "三",
    "pinyin": "sān",
    "extraPinyin": [],
    "lesson": "金木水火土",
    "writable": true
  },
  {
    "char": "四",
    "pinyin": "sì",
    "extraPinyin": [],
    "lesson": "金木水火土",
    "writable": true
  },
  {
    "char": "五",
    "pinyin": "wǔ",
    "extraPinyin": [],
    "lesson": "金木水火土",
    "writable": true
  },
  {
    "char": "上",
    "pinyin": "shàng",
    "extraPinyin": [
      "shǎng"
    ],
    "lesson": "金木水火土",
    "writable": true
  },
  {
    "char": "下",
    "pinyin": "xià",
    "extraPinyin": [],
    "lesson": "金木水火土",
    "writable": true
  },
  {
    "char": "口",
    "pinyin": "kǒu",
    "extraPinyin": [],
    "lesson": "口耳目手足",
    "writable": true
  },
  {
    "char": "耳",
    "pinyin": "ěr",
    "extraPinyin": [],
    "lesson": "口耳目手足",
    "writable": true
  },
  {
    "char": "目",
    "pinyin": "mù",
    "extraPinyin": [],
    "lesson": "口耳目手足",
    "writable": true
  },
  {
    "char": "手",
    "pinyin": "shǒu",
    "extraPinyin": [],
    "lesson": "口耳目手足",
    "writable": true
  },
  {
    "char": "足",
    "pinyin": "zú",
    "extraPinyin": [],
    "lesson": "口耳目手足",
    "writable": false
  },
  {
    "char": "站",
    "pinyin": "zhàn",
    "extraPinyin": [],
    "lesson": "口耳目手足",
    "writable": false
  },
  {
    "char": "坐",
    "pinyin": "zuò",
    "extraPinyin": [],
    "lesson": "口耳目手足",
    "writable": false
  },
  {
    "char": "日",
    "pinyin": "rì",
    "extraPinyin": [],
    "lesson": "日月山川",
    "writable": true
  },
  {
    "char": "月",
    "pinyin": "yuè",
    "extraPinyin": [],
    "lesson": "日月山川",
    "writable": true
  },
  {
    "char": "山",
    "pinyin": "shān",
    "extraPinyin": [],
    "lesson": "日月山川",
    "writable": true
  },
  {
    "char": "川",
    "pinyin": "chuān",
    "extraPinyin": [],
    "lesson": "日月山川",
    "writable": false
  },
  {
    "char": "水",
    "pinyin": "shuǐ",
    "extraPinyin": [],
    "lesson": "日月山川",
    "writable": true
  },
  {
    "char": "火",
    "pinyin": "huǒ",
    "extraPinyin": [],
    "lesson": "日月山川",
    "writable": true
  },
  {
    "char": "田",
    "pinyin": "tián",
    "extraPinyin": [],
    "lesson": "日月山川",
    "writable": true
  },
  {
    "char": "禾",
    "pinyin": "hé",
    "extraPinyin": [],
    "lesson": "日月山川",
    "writable": true
  },
  {
    "char": "六",
    "pinyin": "liù",
    "extraPinyin": [
      "lù"
    ],
    "lesson": "语文园地一",
    "writable": true
  },
  {
    "char": "七",
    "pinyin": "qī",
    "extraPinyin": [],
    "lesson": "语文园地一",
    "writable": true
  },
  {
    "char": "八",
    "pinyin": "bā",
    "extraPinyin": [],
    "lesson": "语文园地一",
    "writable": true
  },
  {
    "char": "九",
    "pinyin": "jiǔ",
    "extraPinyin": [],
    "lesson": "语文园地一",
    "writable": true
  },
  {
    "char": "十",
    "pinyin": "shí",
    "extraPinyin": [],
    "lesson": "语文园地一",
    "writable": true
  },
  {
    "char": "爸",
    "pinyin": "bà",
    "extraPinyin": [],
    "lesson": "b p m f",
    "writable": true
  },
  {
    "char": "妈",
    "pinyin": "mā",
    "extraPinyin": [],
    "lesson": "b p m f",
    "writable": true
  },
  {
    "char": "大",
    "pinyin": "dà",
    "extraPinyin": [
      "dài",
      "tài"
    ],
    "lesson": "d t n l",
    "writable": true
  },
  {
    "char": "马",
    "pinyin": "mǎ",
    "extraPinyin": [],
    "lesson": "d t n l",
    "writable": true
  },
  {
    "char": "路",
    "pinyin": "lù",
    "extraPinyin": [],
    "lesson": "d t n l",
    "writable": false
  },
  {
    "char": "土",
    "pinyin": "tǔ",
    "extraPinyin": [],
    "lesson": "d t n l",
    "writable": true
  },
  {
    "char": "本",
    "pinyin": "běn",
    "extraPinyin": [],
    "lesson": "语文园地二",
    "writable": true
  },
  {
    "char": "学",
    "pinyin": "xué",
    "extraPinyin": [],
    "lesson": "语文园地二",
    "writable": false
  },
  {
    "char": "校",
    "pinyin": "xiào",
    "extraPinyin": [
      "jiào"
    ],
    "lesson": "语文园地二",
    "writable": false
  },
  {
    "char": "班",
    "pinyin": "bān",
    "extraPinyin": [],
    "lesson": "语文园地二",
    "writable": false
  },
  {
    "char": "级",
    "pinyin": "jí",
    "extraPinyin": [],
    "lesson": "语文园地二",
    "writable": false
  },
  {
    "char": "姓",
    "pinyin": "xìng",
    "extraPinyin": [],
    "lesson": "语文园地二",
    "writable": false
  },
  {
    "char": "名",
    "pinyin": "míng",
    "extraPinyin": [],
    "lesson": "语文园地二",
    "writable": false
  },
  {
    "char": "王",
    "pinyin": "wáng",
    "extraPinyin": [
      "wàng"
    ],
    "lesson": "语文园地二",
    "writable": true
  },
  {
    "char": "哥",
    "pinyin": "gē",
    "extraPinyin": [],
    "lesson": "g k h",
    "writable": false
  },
  {
    "char": "弟",
    "pinyin": "dì",
    "extraPinyin": [
      "tì",
      "tuí"
    ],
    "lesson": "g k h",
    "writable": false
  },
  {
    "char": "画",
    "pinyin": "huà",
    "extraPinyin": [],
    "lesson": "g k h",
    "writable": false
  },
  {
    "char": "花",
    "pinyin": "huā",
    "extraPinyin": [],
    "lesson": "g k h",
    "writable": false
  },
  {
    "char": "打",
    "pinyin": "dǎ",
    "extraPinyin": [
      "dá"
    ],
    "lesson": "j q x",
    "writable": false
  },
  {
    "char": "棋",
    "pinyin": "qí",
    "extraPinyin": [],
    "lesson": "j q x",
    "writable": false
  },
  {
    "char": "积",
    "pinyin": "jī",
    "extraPinyin": [],
    "lesson": "j q x",
    "writable": false
  },
  {
    "char": "木",
    "pinyin": "mù",
    "extraPinyin": [],
    "lesson": "j q x",
    "writable": true
  },
  {
    "char": "字",
    "pinyin": "zì",
    "extraPinyin": [],
    "lesson": "z c s",
    "writable": false
  },
  {
    "char": "词",
    "pinyin": "cí",
    "extraPinyin": [],
    "lesson": "z c s",
    "writable": false
  },
  {
    "char": "句",
    "pinyin": "jù",
    "extraPinyin": [
      "gōu"
    ],
    "lesson": "z c s",
    "writable": false
  },
  {
    "char": "子",
    "pinyin": "zǐ",
    "extraPinyin": [],
    "lesson": "z c s",
    "writable": true
  },
  {
    "char": "桌",
    "pinyin": "zhuō",
    "extraPinyin": [],
    "lesson": "zh ch sh r",
    "writable": false
  },
  {
    "char": "纸",
    "pinyin": "zhǐ",
    "extraPinyin": [],
    "lesson": "zh ch sh r",
    "writable": false
  },
  {
    "char": "读",
    "pinyin": "dú",
    "extraPinyin": [
      "dòu"
    ],
    "lesson": "zh ch sh r",
    "writable": false
  },
  {
    "char": "书",
    "pinyin": "shū",
    "extraPinyin": [],
    "lesson": "zh ch sh r",
    "writable": false
  },
  {
    "char": "鱼",
    "pinyin": "yú",
    "extraPinyin": [],
    "lesson": "y w",
    "writable": false
  },
  {
    "char": "鸭",
    "pinyin": "yā",
    "extraPinyin": [],
    "lesson": "y w",
    "writable": false
  },
  {
    "char": "乌",
    "pinyin": "wū",
    "extraPinyin": [],
    "lesson": "y w",
    "writable": false
  },
  {
    "char": "鸦",
    "pinyin": "yā",
    "extraPinyin": [],
    "lesson": "y w",
    "writable": false
  },
  {
    "char": "午",
    "pinyin": "wǔ",
    "extraPinyin": [],
    "lesson": "语文园地三",
    "writable": true
  },
  {
    "char": "星",
    "pinyin": "xīng",
    "extraPinyin": [],
    "lesson": "语文园地三",
    "writable": false
  },
  {
    "char": "期",
    "pinyin": "qī",
    "extraPinyin": [
      "jī"
    ],
    "lesson": "语文园地三",
    "writable": false
  },
  {
    "char": "语",
    "pinyin": "yǔ",
    "extraPinyin": [
      "yù"
    ],
    "lesson": "语文园地三",
    "writable": false
  },
  {
    "char": "文",
    "pinyin": "wén",
    "extraPinyin": [],
    "lesson": "语文园地三",
    "writable": false
  },
  {
    "char": "数",
    "pinyin": "shù",
    "extraPinyin": [
      "shǔ",
      "shuò"
    ],
    "lesson": "语文园地三",
    "writable": false
  },
  {
    "char": "写",
    "pinyin": "xiě",
    "extraPinyin": [],
    "lesson": "语文园地三",
    "writable": false
  },
  {
    "char": "会",
    "pinyin": "huì",
    "extraPinyin": [
      "kuài"
    ],
    "lesson": "语文园地三",
    "writable": false
  },
  {
    "char": "白",
    "pinyin": "bái",
    "extraPinyin": [],
    "lesson": "ai ei ui",
    "writable": true
  },
  {
    "char": "菜",
    "pinyin": "cài",
    "extraPinyin": [],
    "lesson": "ai ei ui",
    "writable": false
  },
  {
    "char": "西",
    "pinyin": "xī",
    "extraPinyin": [],
    "lesson": "ai ei ui",
    "writable": true
  },
  {
    "char": "瓜",
    "pinyin": "guā",
    "extraPinyin": [],
    "lesson": "ai ei ui",
    "writable": false
  },
  {
    "char": "果",
    "pinyin": "guǒ",
    "extraPinyin": [],
    "lesson": "ai ei ui",
    "writable": true
  },
  {
    "char": "小",
    "pinyin": "xiǎo",
    "extraPinyin": [],
    "lesson": "ao ou iu",
    "writable": true
  },
  {
    "char": "桥",
    "pinyin": "qiáo",
    "extraPinyin": [],
    "lesson": "ao ou iu",
    "writable": false
  },
  {
    "char": "流",
    "pinyin": "liú",
    "extraPinyin": [],
    "lesson": "ao ou iu",
    "writable": false
  },
  {
    "char": "柳",
    "pinyin": "liǔ",
    "extraPinyin": [],
    "lesson": "ao ou iu",
    "writable": false
  },
  {
    "char": "开",
    "pinyin": "kāi",
    "extraPinyin": [],
    "lesson": "ie üe er",
    "writable": true
  },
  {
    "char": "雪",
    "pinyin": "xuě",
    "extraPinyin": [],
    "lesson": "ie üe er",
    "writable": false
  },
  {
    "char": "夜",
    "pinyin": "yè",
    "extraPinyin": [],
    "lesson": "ie üe er",
    "writable": false
  },
  {
    "char": "色",
    "pinyin": "sè",
    "extraPinyin": [],
    "lesson": "ie üe er",
    "writable": false
  },
  {
    "char": "美",
    "pinyin": "měi",
    "extraPinyin": [],
    "lesson": "ie üe er",
    "writable": false
  },
  {
    "char": "蓝",
    "pinyin": "lán",
    "extraPinyin": [],
    "lesson": "an en in un ün",
    "writable": false
  },
  {
    "char": "云",
    "pinyin": "yún",
    "extraPinyin": [],
    "lesson": "an en in un ün",
    "writable": true
  },
  {
    "char": "草",
    "pinyin": "cǎo",
    "extraPinyin": [],
    "lesson": "an en in un ün",
    "writable": false
  },
  {
    "char": "原",
    "pinyin": "yuán",
    "extraPinyin": [],
    "lesson": "an en in un ün",
    "writable": false
  },
  {
    "char": "冰",
    "pinyin": "bīng",
    "extraPinyin": [],
    "lesson": "ang eng ing ong",
    "writable": false
  },
  {
    "char": "自",
    "pinyin": "zì",
    "extraPinyin": [],
    "lesson": "ang eng ing ong",
    "writable": false
  },
  {
    "char": "行",
    "pinyin": "háng",
    "extraPinyin": [
      "xíng"
    ],
    "lesson": "ang eng ing ong",
    "writable": false
  },
  {
    "char": "车",
    "pinyin": "chē",
    "extraPinyin": [
      "jū"
    ],
    "lesson": "ang eng ing ong",
    "writable": false
  },
  {
    "char": "晚",
    "pinyin": "wǎn",
    "extraPinyin": [],
    "lesson": "语文园地四",
    "writable": false
  },
  {
    "char": "昨",
    "pinyin": "zuó",
    "extraPinyin": [],
    "lesson": "语文园地四",
    "writable": false
  },
  {
    "char": "今",
    "pinyin": "jīn",
    "extraPinyin": [],
    "lesson": "语文园地四",
    "writable": false
  },
  {
    "char": "明",
    "pinyin": "míng",
    "extraPinyin": [],
    "lesson": "语文园地四",
    "writable": false
  },
  {
    "char": "个",
    "pinyin": "gè",
    "extraPinyin": [
      "gě"
    ],
    "lesson": "语文园地四",
    "writable": true
  },
  {
    "char": "这",
    "pinyin": "zhè",
    "extraPinyin": [
      "zhèi"
    ],
    "lesson": "语文园地四",
    "writable": false
  },
  {
    "char": "去",
    "pinyin": "qù",
    "extraPinyin": [],
    "lesson": "语文园地四",
    "writable": true
  },
  {
    "char": "年",
    "pinyin": "nián",
    "extraPinyin": [],
    "lesson": "语文园地四",
    "writable": true
  },
  {
    "char": "秋",
    "pinyin": "qiū",
    "extraPinyin": [],
    "lesson": "秋天",
    "writable": false
  },
  {
    "char": "气",
    "pinyin": "qì",
    "extraPinyin": [],
    "lesson": "秋天",
    "writable": false
  },
  {
    "char": "了",
    "pinyin": "liǎo",
    "extraPinyin": [
      "le"
    ],
    "lesson": "秋天",
    "writable": true
  },
  {
    "char": "树",
    "pinyin": "shù",
    "extraPinyin": [],
    "lesson": "秋天",
    "writable": false
  },
  {
    "char": "叶",
    "pinyin": "yè",
    "extraPinyin": [
      "xié"
    ],
    "lesson": "秋天",
    "writable": true
  },
  {
    "char": "黄",
    "pinyin": "huáng",
    "extraPinyin": [],
    "lesson": "秋天",
    "writable": false
  },
  {
    "char": "片",
    "pinyin": "piàn",
    "extraPinyin": [
      "piān"
    ],
    "lesson": "秋天",
    "writable": false
  },
  {
    "char": "从",
    "pinyin": "cóng",
    "extraPinyin": [
      "zòng"
    ],
    "lesson": "秋天",
    "writable": false
  },
  {
    "char": "来",
    "pinyin": "lái",
    "extraPinyin": [],
    "lesson": "秋天",
    "writable": true
  },
  {
    "char": "飞",
    "pinyin": "fēi",
    "extraPinyin": [],
    "lesson": "秋天",
    "writable": false
  },
  {
    "char": "江",
    "pinyin": "jiāng",
    "extraPinyin": [],
    "lesson": "江南",
    "writable": false
  },
  {
    "char": "南",
    "pinyin": "nán",
    "extraPinyin": [
      "nā"
    ],
    "lesson": "江南",
    "writable": false
  },
  {
    "char": "可",
    "pinyin": "kě",
    "extraPinyin": [
      "kè"
    ],
    "lesson": "江南",
    "writable": true
  },
  {
    "char": "采",
    "pinyin": "cǎi",
    "extraPinyin": [
      "cài"
    ],
    "lesson": "江南",
    "writable": false
  },
  {
    "char": "莲",
    "pinyin": "lián",
    "extraPinyin": [],
    "lesson": "江南",
    "writable": false
  },
  {
    "char": "戏",
    "pinyin": "xì",
    "extraPinyin": [
      "hū"
    ],
    "lesson": "江南",
    "writable": false
  },
  {
    "char": "间",
    "pinyin": "jiān",
    "extraPinyin": [
      "jiàn"
    ],
    "lesson": "江南",
    "writable": false
  },
  {
    "char": "东",
    "pinyin": "dōng",
    "extraPinyin": [],
    "lesson": "江南",
    "writable": true
  },
  {
    "char": "北",
    "pinyin": "běi",
    "extraPinyin": [
      "bèi"
    ],
    "lesson": "江南",
    "writable": false
  },
  {
    "char": "的",
    "pinyin": "dí",
    "extraPinyin": [
      "dì",
      "de"
    ],
    "lesson": "雪地里的小画家",
    "writable": false
  },
  {
    "char": "家",
    "pinyin": "jiā",
    "extraPinyin": [
      "jia",
      "jie"
    ],
    "lesson": "雪地里的小画家",
    "writable": false
  },
  {
    "char": "鸡",
    "pinyin": "jī",
    "extraPinyin": [],
    "lesson": "雪地里的小画家",
    "writable": false
  },
  {
    "char": "竹",
    "pinyin": "zhú",
    "extraPinyin": [],
    "lesson": "雪地里的小画家",
    "writable": true
  },
  {
    "char": "牙",
    "pinyin": "yá",
    "extraPinyin": [],
    "lesson": "雪地里的小画家",
    "writable": true
  },
  {
    "char": "用",
    "pinyin": "yòng",
    "extraPinyin": [],
    "lesson": "雪地里的小画家",
    "writable": true
  },
  {
    "char": "几",
    "pinyin": "jī",
    "extraPinyin": [
      "jǐ"
    ],
    "lesson": "雪地里的小画家",
    "writable": true
  },
  {
    "char": "步",
    "pinyin": "bù",
    "extraPinyin": [],
    "lesson": "雪地里的小画家",
    "writable": false
  },
  {
    "char": "没",
    "pinyin": "méi",
    "extraPinyin": [
      "mò"
    ],
    "lesson": "雪地里的小画家",
    "writable": false
  },
  {
    "char": "参",
    "pinyin": "cān",
    "extraPinyin": [
      "shēn",
      "cēn",
      "sān"
    ],
    "lesson": "雪地里的小画家",
    "writable": false
  },
  {
    "char": "加",
    "pinyin": "jiā",
    "extraPinyin": [],
    "lesson": "雪地里的小画家",
    "writable": false
  },
  {
    "char": "鸟",
    "pinyin": "niǎo",
    "extraPinyin": [],
    "lesson": "四季",
    "writable": true
  },
  {
    "char": "说",
    "pinyin": "shuō",
    "extraPinyin": [
      "shuì",
      "yuè"
    ],
    "lesson": "四季",
    "writable": false
  },
  {
    "char": "是",
    "pinyin": "shì",
    "extraPinyin": [],
    "lesson": "四季",
    "writable": true
  },
  {
    "char": "春",
    "pinyin": "chūn",
    "extraPinyin": [],
    "lesson": "四季",
    "writable": false
  },
  {
    "char": "青",
    "pinyin": "qīng",
    "extraPinyin": [],
    "lesson": "四季",
    "writable": false
  },
  {
    "char": "蛙",
    "pinyin": "wā",
    "extraPinyin": [],
    "lesson": "四季",
    "writable": false
  },
  {
    "char": "夏",
    "pinyin": "xià",
    "extraPinyin": [],
    "lesson": "四季",
    "writable": false
  },
  {
    "char": "着",
    "pinyin": "zhuó",
    "extraPinyin": [
      "zháo",
      "zhāo",
      "zhe"
    ],
    "lesson": "四季",
    "writable": false
  },
  {
    "char": "皮",
    "pinyin": "pí",
    "extraPinyin": [],
    "lesson": "四季",
    "writable": false
  },
  {
    "char": "就",
    "pinyin": "jiù",
    "extraPinyin": [],
    "lesson": "四季",
    "writable": false
  },
  {
    "char": "冬",
    "pinyin": "dōng",
    "extraPinyin": [],
    "lesson": "四季",
    "writable": false
  },
  {
    "char": "男",
    "pinyin": "nán",
    "extraPinyin": [],
    "lesson": "语文园地五",
    "writable": true
  },
  {
    "char": "女",
    "pinyin": "nǚ",
    "extraPinyin": [
      "rǔ"
    ],
    "lesson": "语文园地五",
    "writable": true
  },
  {
    "char": "关",
    "pinyin": "guān",
    "extraPinyin": [],
    "lesson": "语文园地五",
    "writable": true
  },
  {
    "char": "正",
    "pinyin": "zhèng",
    "extraPinyin": [
      "zhēng"
    ],
    "lesson": "语文园地五",
    "writable": true
  },
  {
    "char": "反",
    "pinyin": "fǎn",
    "extraPinyin": [],
    "lesson": "语文园地五",
    "writable": false
  },
  {
    "char": "先",
    "pinyin": "xiān",
    "extraPinyin": [],
    "lesson": "语文园地五",
    "writable": true
  },
  {
    "char": "后",
    "pinyin": "hòu",
    "extraPinyin": [],
    "lesson": "语文园地五",
    "writable": false
  },
  {
    "char": "内",
    "pinyin": "nèi",
    "extraPinyin": [
      "nà"
    ],
    "lesson": "语文园地五",
    "writable": false
  },
  {
    "char": "外",
    "pinyin": "wài",
    "extraPinyin": [],
    "lesson": "语文园地五",
    "writable": false
  },
  {
    "char": "对",
    "pinyin": "duì",
    "extraPinyin": [],
    "lesson": "对韵歌",
    "writable": false
  },
  {
    "char": "歌",
    "pinyin": "gē",
    "extraPinyin": [],
    "lesson": "对韵歌",
    "writable": false
  },
  {
    "char": "雨",
    "pinyin": "yǔ",
    "extraPinyin": [
      "yù"
    ],
    "lesson": "对韵歌",
    "writable": true
  },
  {
    "char": "风",
    "pinyin": "fēng",
    "extraPinyin": [
      "fěng"
    ],
    "lesson": "对韵歌",
    "writable": true
  },
  {
    "char": "虫",
    "pinyin": "chóng",
    "extraPinyin": [
      "huǐ"
    ],
    "lesson": "对韵歌",
    "writable": true
  },
  {
    "char": "清",
    "pinyin": "qīng",
    "extraPinyin": [],
    "lesson": "对韵歌",
    "writable": false
  },
  {
    "char": "绿",
    "pinyin": "lǜ",
    "extraPinyin": [
      "lù"
    ],
    "lesson": "对韵歌",
    "writable": false
  },
  {
    "char": "桃",
    "pinyin": "táo",
    "extraPinyin": [],
    "lesson": "对韵歌",
    "writable": false
  },
  {
    "char": "红",
    "pinyin": "hóng",
    "extraPinyin": [
      "gōng"
    ],
    "lesson": "对韵歌",
    "writable": false
  },
  {
    "char": "力",
    "pinyin": "lì",
    "extraPinyin": [],
    "lesson": "日月明",
    "writable": true
  },
  {
    "char": "尖",
    "pinyin": "jiān",
    "extraPinyin": [],
    "lesson": "日月明",
    "writable": false
  },
  {
    "char": "尘",
    "pinyin": "chén",
    "extraPinyin": [],
    "lesson": "日月明",
    "writable": false
  },
  {
    "char": "众",
    "pinyin": "zhòng",
    "extraPinyin": [],
    "lesson": "日月明",
    "writable": false
  },
  {
    "char": "双",
    "pinyin": "shuāng",
    "extraPinyin": [],
    "lesson": "日月明",
    "writable": false
  },
  {
    "char": "林",
    "pinyin": "lín",
    "extraPinyin": [],
    "lesson": "日月明",
    "writable": false
  },
  {
    "char": "森",
    "pinyin": "sēn",
    "extraPinyin": [],
    "lesson": "日月明",
    "writable": false
  },
  {
    "char": "不",
    "pinyin": "bù",
    "extraPinyin": [
      "fǒu"
    ],
    "lesson": "日月明",
    "writable": true
  },
  {
    "char": "条",
    "pinyin": "tiáo",
    "extraPinyin": [
      "tiāo"
    ],
    "lesson": "日月明",
    "writable": false
  },
  {
    "char": "心",
    "pinyin": "xīn",
    "extraPinyin": [],
    "lesson": "日月明",
    "writable": true
  },
  {
    "char": "金",
    "pinyin": "jīn",
    "extraPinyin": [],
    "lesson": "日月明",
    "writable": false
  },
  {
    "char": "包",
    "pinyin": "bāo",
    "extraPinyin": [],
    "lesson": "小书包",
    "writable": false
  },
  {
    "char": "尺",
    "pinyin": "chǐ",
    "extraPinyin": [
      "chě"
    ],
    "lesson": "小书包",
    "writable": true
  },
  {
    "char": "作",
    "pinyin": "zuò",
    "extraPinyin": [],
    "lesson": "小书包",
    "writable": false
  },
  {
    "char": "业",
    "pinyin": "yè",
    "extraPinyin": [],
    "lesson": "小书包",
    "writable": false
  },
  {
    "char": "笔",
    "pinyin": "bǐ",
    "extraPinyin": [],
    "lesson": "小书包",
    "writable": false
  },
  {
    "char": "刀",
    "pinyin": "dāo",
    "extraPinyin": [],
    "lesson": "小书包",
    "writable": true
  },
  {
    "char": "宝",
    "pinyin": "bǎo",
    "extraPinyin": [],
    "lesson": "小书包",
    "writable": false
  },
  {
    "char": "贝",
    "pinyin": "bèi",
    "extraPinyin": [],
    "lesson": "小书包",
    "writable": false
  },
  {
    "char": "少",
    "pinyin": "shǎo",
    "extraPinyin": [
      "shào"
    ],
    "lesson": "小书包",
    "writable": true
  },
  {
    "char": "课",
    "pinyin": "kè",
    "extraPinyin": [],
    "lesson": "小书包",
    "writable": false
  },
  {
    "char": "早",
    "pinyin": "zǎo",
    "extraPinyin": [],
    "lesson": "小书包",
    "writable": false
  },
  {
    "char": "升",
    "pinyin": "shēng",
    "extraPinyin": [],
    "lesson": "升国旗",
    "writable": false
  },
  {
    "char": "国",
    "pinyin": "guó",
    "extraPinyin": [],
    "lesson": "升国旗",
    "writable": false
  },
  {
    "char": "旗",
    "pinyin": "qí",
    "extraPinyin": [],
    "lesson": "升国旗",
    "writable": false
  },
  {
    "char": "中",
    "pinyin": "zhōng",
    "extraPinyin": [
      "zhòng"
    ],
    "lesson": "升国旗",
    "writable": true
  },
  {
    "char": "们",
    "pinyin": "mén",
    "extraPinyin": [],
    "lesson": "升国旗",
    "writable": false
  },
  {
    "char": "声",
    "pinyin": "shēng",
    "extraPinyin": [],
    "lesson": "升国旗",
    "writable": false
  },
  {
    "char": "起",
    "pinyin": "qǐ",
    "extraPinyin": [],
    "lesson": "升国旗",
    "writable": false
  },
  {
    "char": "多",
    "pinyin": "duō",
    "extraPinyin": [],
    "lesson": "升国旗",
    "writable": true
  },
  {
    "char": "么",
    "pinyin": "mó",
    "extraPinyin": [
      "ma",
      "me",
      "yāo"
    ],
    "lesson": "升国旗",
    "writable": false
  },
  {
    "char": "向",
    "pinyin": "xiàng",
    "extraPinyin": [],
    "lesson": "升国旗",
    "writable": false
  },
  {
    "char": "立",
    "pinyin": "lì",
    "extraPinyin": [],
    "lesson": "升国旗",
    "writable": true
  },
  {
    "char": "老",
    "pinyin": "lǎo",
    "extraPinyin": [],
    "lesson": "语文园地六",
    "writable": false
  },
  {
    "char": "师",
    "pinyin": "shī",
    "extraPinyin": [],
    "lesson": "语文园地六",
    "writable": false
  },
  {
    "char": "工",
    "pinyin": "gōng",
    "extraPinyin": [],
    "lesson": "语文园地六",
    "writable": true
  },
  {
    "char": "厂",
    "pinyin": "chǎng",
    "extraPinyin": [
      "ān",
      "yǎn",
      "hǎn"
    ],
    "lesson": "语文园地六",
    "writable": true
  },
  {
    "char": "医",
    "pinyin": "yī",
    "extraPinyin": [],
    "lesson": "语文园地六",
    "writable": false
  },
  {
    "char": "院",
    "pinyin": "yuàn",
    "extraPinyin": [],
    "lesson": "语文园地六",
    "writable": false
  },
  {
    "char": "生",
    "pinyin": "shēng",
    "extraPinyin": [],
    "lesson": "语文园地六",
    "writable": false
  },
  {
    "char": "门",
    "pinyin": "mén",
    "extraPinyin": [],
    "lesson": "语文园地六",
    "writable": true
  },
  {
    "char": "卫",
    "pinyin": "wèi",
    "extraPinyin": [],
    "lesson": "语文园地六",
    "writable": true
  },
  {
    "char": "船",
    "pinyin": "chuán",
    "extraPinyin": [],
    "lesson": "小小的船",
    "writable": false
  },
  {
    "char": "弯",
    "pinyin": "wān",
    "extraPinyin": [],
    "lesson": "小小的船",
    "writable": false
  },
  {
    "char": "儿",
    "pinyin": "ér",
    "extraPinyin": [],
    "lesson": "小小的船",
    "writable": true
  },
  {
    "char": "两",
    "pinyin": "liǎng",
    "extraPinyin": [],
    "lesson": "小小的船",
    "writable": false
  },
  {
    "char": "头",
    "pinyin": "tóu",
    "extraPinyin": [
      "tou"
    ],
    "lesson": "小小的船",
    "writable": true
  },
  {
    "char": "在",
    "pinyin": "zài",
    "extraPinyin": [],
    "lesson": "小小的船",
    "writable": true
  },
  {
    "char": "里",
    "pinyin": "lǐ",
    "extraPinyin": [],
    "lesson": "小小的船",
    "writable": true
  },
  {
    "char": "看",
    "pinyin": "kàn",
    "extraPinyin": [
      "kān"
    ],
    "lesson": "小小的船",
    "writable": false
  },
  {
    "char": "见",
    "pinyin": "jiàn",
    "extraPinyin": [
      "xiàn"
    ],
    "lesson": "小小的船",
    "writable": true
  },
  {
    "char": "闪",
    "pinyin": "shǎn",
    "extraPinyin": [],
    "lesson": "小小的船",
    "writable": false
  },
  {
    "char": "影",
    "pinyin": "yǐng",
    "extraPinyin": [],
    "lesson": "影子",
    "writable": false
  },
  {
    "char": "前",
    "pinyin": "qián",
    "extraPinyin": [],
    "lesson": "影子",
    "writable": false
  },
  {
    "char": "常",
    "pinyin": "cháng",
    "extraPinyin": [],
    "lesson": "影子",
    "writable": false
  },
  {
    "char": "黑",
    "pinyin": "hēi",
    "extraPinyin": [],
    "lesson": "影子",
    "writable": false
  },
  {
    "char": "狗",
    "pinyin": "gǒu",
    "extraPinyin": [],
    "lesson": "影子",
    "writable": false
  },
  {
    "char": "左",
    "pinyin": "zuǒ",
    "extraPinyin": [],
    "lesson": "影子",
    "writable": true
  },
  {
    "char": "右",
    "pinyin": "yòu",
    "extraPinyin": [],
    "lesson": "影子",
    "writable": true
  },
  {
    "char": "它",
    "pinyin": "tā",
    "extraPinyin": [],
    "lesson": "影子",
    "writable": false
  },
  {
    "char": "好",
    "pinyin": "hǎo",
    "extraPinyin": [
      "hào"
    ],
    "lesson": "影子",
    "writable": false
  },
  {
    "char": "朋",
    "pinyin": "péng",
    "extraPinyin": [],
    "lesson": "影子",
    "writable": false
  },
  {
    "char": "友",
    "pinyin": "yǒu",
    "extraPinyin": [],
    "lesson": "影子",
    "writable": false
  },
  {
    "char": "件",
    "pinyin": "jiàn",
    "extraPinyin": [],
    "lesson": "两件宝",
    "writable": false
  },
  {
    "char": "有",
    "pinyin": "yǒu",
    "extraPinyin": [
      "yòu"
    ],
    "lesson": "两件宝",
    "writable": true
  },
  {
    "char": "和",
    "pinyin": "hé",
    "extraPinyin": [
      "hè",
      "huó",
      "huò",
      "hú"
    ],
    "lesson": "两件宝",
    "writable": true
  },
  {
    "char": "做",
    "pinyin": "zuò",
    "extraPinyin": [],
    "lesson": "两件宝",
    "writable": false
  },
  {
    "char": "也",
    "pinyin": "yě",
    "extraPinyin": [],
    "lesson": "两件宝",
    "writable": true
  },
  {
    "char": "办",
    "pinyin": "bàn",
    "extraPinyin": [],
    "lesson": "两件宝",
    "writable": false
  },
  {
    "char": "到",
    "pinyin": "dào",
    "extraPinyin": [],
    "lesson": "两件宝",
    "writable": false
  },
  {
    "char": "又",
    "pinyin": "yòu",
    "extraPinyin": [],
    "lesson": "两件宝",
    "writable": true
  },
  {
    "char": "才",
    "pinyin": "cái",
    "extraPinyin": [],
    "lesson": "两件宝",
    "writable": true
  },
  {
    "char": "能",
    "pinyin": "néng",
    "extraPinyin": [
      "nài"
    ],
    "lesson": "两件宝",
    "writable": false
  },
  {
    "char": "爷",
    "pinyin": "yé",
    "extraPinyin": [],
    "lesson": "语文园地七",
    "writable": false
  },
  {
    "char": "奶",
    "pinyin": "nǎi",
    "extraPinyin": [],
    "lesson": "语文园地七",
    "writable": false
  },
  {
    "char": "叔",
    "pinyin": "shū",
    "extraPinyin": [],
    "lesson": "语文园地七",
    "writable": false
  },
  {
    "char": "姐",
    "pinyin": "jiě",
    "extraPinyin": [],
    "lesson": "语文园地七",
    "writable": false
  },
  {
    "char": "妹",
    "pinyin": "mèi",
    "extraPinyin": [],
    "lesson": "语文园地七",
    "writable": false
  },
  {
    "char": "比",
    "pinyin": "bǐ",
    "extraPinyin": [],
    "lesson": "比尾巴",
    "writable": true
  },
  {
    "char": "尾",
    "pinyin": "wěi",
    "extraPinyin": [
      "yǐ"
    ],
    "lesson": "比尾巴",
    "writable": false
  },
  {
    "char": "巴",
    "pinyin": "bā",
    "extraPinyin": [],
    "lesson": "比尾巴",
    "writable": true
  },
  {
    "char": "谁",
    "pinyin": "shuí",
    "extraPinyin": [],
    "lesson": "比尾巴",
    "writable": false
  },
  {
    "char": "长",
    "pinyin": "cháng",
    "extraPinyin": [
      "zhǎng"
    ],
    "lesson": "比尾巴",
    "writable": true
  },
  {
    "char": "短",
    "pinyin": "duǎn",
    "extraPinyin": [],
    "lesson": "比尾巴",
    "writable": false
  },
  {
    "char": "把",
    "pinyin": "bǎ",
    "extraPinyin": [
      "bà"
    ],
    "lesson": "比尾巴",
    "writable": false
  },
  {
    "char": "伞",
    "pinyin": "sǎn",
    "extraPinyin": [],
    "lesson": "比尾巴",
    "writable": false
  },
  {
    "char": "兔",
    "pinyin": "tù",
    "extraPinyin": [],
    "lesson": "比尾巴",
    "writable": false
  },
  {
    "char": "最",
    "pinyin": "zuì",
    "extraPinyin": [],
    "lesson": "比尾巴",
    "writable": false
  },
  {
    "char": "公",
    "pinyin": "gōng",
    "extraPinyin": [],
    "lesson": "比尾巴",
    "writable": true
  },
  {
    "char": "喝",
    "pinyin": "hē",
    "extraPinyin": [
      "hè",
      "yè"
    ],
    "lesson": "乌鸦喝水",
    "writable": false
  },
  {
    "char": "只",
    "pinyin": "zhī",
    "extraPinyin": [
      "zhǐ"
    ],
    "lesson": "乌鸦喝水",
    "writable": true
  },
  {
    "char": "处",
    "pinyin": "chǔ",
    "extraPinyin": [
      "chù"
    ],
    "lesson": "乌鸦喝水",
    "writable": false
  },
  {
    "char": "找",
    "pinyin": "zhǎo",
    "extraPinyin": [],
    "lesson": "乌鸦喝水",
    "writable": false
  },
  {
    "char": "许",
    "pinyin": "xǔ",
    "extraPinyin": [
      "hǔ"
    ],
    "lesson": "乌鸦喝水",
    "writable": false
  },
  {
    "char": "石",
    "pinyin": "shí",
    "extraPinyin": [
      "dàn"
    ],
    "lesson": "乌鸦喝水",
    "writable": true
  },
  {
    "char": "出",
    "pinyin": "chū",
    "extraPinyin": [],
    "lesson": "乌鸦喝水",
    "writable": true
  },
  {
    "char": "法",
    "pinyin": "fǎ",
    "extraPinyin": [],
    "lesson": "乌鸦喝水",
    "writable": false
  },
  {
    "char": "放",
    "pinyin": "fàng",
    "extraPinyin": [],
    "lesson": "乌鸦喝水",
    "writable": false
  },
  {
    "char": "进",
    "pinyin": "jìn",
    "extraPinyin": [],
    "lesson": "乌鸦喝水",
    "writable": false
  },
  {
    "char": "高",
    "pinyin": "gāo",
    "extraPinyin": [],
    "lesson": "乌鸦喝水",
    "writable": false
  },
  {
    "char": "点",
    "pinyin": "diǎn",
    "extraPinyin": [],
    "lesson": "雨点儿",
    "writable": false
  },
  {
    "char": "彩",
    "pinyin": "cǎi",
    "extraPinyin": [],
    "lesson": "雨点儿",
    "writable": false
  },
  {
    "char": "半",
    "pinyin": "bàn",
    "extraPinyin": [],
    "lesson": "雨点儿",
    "writable": true
  },
  {
    "char": "空",
    "pinyin": "kōng",
    "extraPinyin": [
      "kòng",
      "kǒng"
    ],
    "lesson": "雨点儿",
    "writable": false
  },
  {
    "char": "问",
    "pinyin": "wèn",
    "extraPinyin": [],
    "lesson": "雨点儿",
    "writable": false
  },
  {
    "char": "回",
    "pinyin": "huí",
    "extraPinyin": [],
    "lesson": "雨点儿",
    "writable": false
  },
  {
    "char": "答",
    "pinyin": "dá",
    "extraPinyin": [
      "dā"
    ],
    "lesson": "雨点儿",
    "writable": false
  },
  {
    "char": "方",
    "pinyin": "fāng",
    "extraPinyin": [],
    "lesson": "雨点儿",
    "writable": false
  },
  {
    "char": "久",
    "pinyin": "jiǔ",
    "extraPinyin": [],
    "lesson": "雨点儿",
    "writable": false
  },
  {
    "char": "更",
    "pinyin": "gēng",
    "extraPinyin": [
      "gèng"
    ],
    "lesson": "雨点儿",
    "writable": false
  },
  {
    "char": "牛",
    "pinyin": "niú",
    "extraPinyin": [],
    "lesson": "语文园地八",
    "writable": true
  },
  {
    "char": "羊",
    "pinyin": "yáng",
    "extraPinyin": [
      "xiáng"
    ],
    "lesson": "语文园地八",
    "writable": true
  },
  {
    "char": "爪",
    "pinyin": "zhǎo",
    "extraPinyin": [
      "zhuǎ"
    ],
    "lesson": "语文园地八",
    "writable": false
  },
  {
    "char": "旦",
    "pinyin": "dàn",
    "extraPinyin": [],
    "lesson": "语文园地八",
    "writable": false
  },
  {
    "char": "拼",
    "pinyin": "pīn",
    "extraPinyin": [],
    "lesson": "语文园地八",
    "writable": false
  },
  {
    "char": "音",
    "pinyin": "yīn",
    "extraPinyin": [],
    "lesson": "语文园地八",
    "writable": false
  }
];

  function getLiteracyList() {
    return literacyList.slice();
  }

  function getWritingList() {
    return literacyList.filter(function (item) {
      return item.writable;
    });
  }

  function getCharItem(charText) {
    return literacyList.find(function (item) {
      return item.char === charText;
    });
  }

  function getLessons() {
    const lessons = [];
    literacyList.forEach(function (item) {
      if (lessons.indexOf(item.lesson) === -1) {
        lessons.push(item.lesson);
      }
    });
    return lessons;
  }

  return {
    getLiteracyList: getLiteracyList,
    getWritingList: getWritingList,
    getCharItem: getCharItem,
    getLessons: getLessons
  };
});
