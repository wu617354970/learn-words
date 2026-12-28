/**
 * @file build-chars.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 根据教材字表文本生成 data-chars.js
 * @updateTime 2026-12-28
 */

const fs = require('fs');
const path = require('path');

const sourceText = `
1 天tiān|地dì、de|人rén|你nǐ|我wǒ|他tā
2 一yī|二èr|三sān|四sì|五wǔ|上shàng、shǎng|下xià
3 口kǒu|耳ěr|目mù|手shǒu|足zú|站zhàn|坐zuò
4 日rì|月yuè|山shān|川chuān|水shuǐ|火huǒ|田tián|禾hé
语文园地一 六liù、lù|七qī|八bā|九jiǔ|十shí
P3 爸bà|妈mā
P4 大dà、dài、tài|马mǎ|路lù|土tǔ
语文园地二 本běn|学xué|校xiào、jiào|班bān|级jí|姓xìng|名míng|王wáng、wàng
P5 哥gē|弟dì、tì、tuí|画huà|花huā
P6 打dǎ、dá|棋qí|积jī|木mù
P7 字zì|词cí|句jù、gōu|子zǐ
P8 桌zhuō|纸zhǐ|读dú、dòu|书shū
P9 鱼yú|鸭yā|乌wū|鸦yā
语文园地三 午wǔ|星xīng|期qī、jī|语yǔ、yù|文wén|数shù、shǔ、shuò|写xiě|会huì、kuài
P10 白bái|菜cài|西xī|瓜guā|果guǒ
P11 小xiǎo|桥qiáo|流liú|柳liǔ
P12 开kāi|雪xuě|夜yè|色sè|美měi
P13 蓝lán|云yún|草cǎo|原yuán
P14 冰bīng|自zì|行háng、xíng|车chē、jū
语文园地四 晚wǎn|昨zuó|今jīn|明míng|个gè、gě|这zhè、zhèi|去qù|年nián
K1 秋qiū|气qì|了liǎo、le|树shù|叶yè、xié|黄huáng|片piàn、piān|从cóng、zòng|来lái|飞fēi
K2 江jiāng|南nán、nā|可kě、kè|采cǎi、cài|莲lián|戏xì、hū|间jiān、jiàn|东dōng|北běi、bèi
K3 的dí、dì、de|家jiā、jia、jie|鸡jī|竹zhú|牙yá|用yòng|几jī、jǐ|步bù|没méi、mò|参cān、shēn、cēn、sān|加jiā
K4 鸟niǎo|说shuō、shuì、yuè|是shì|春chūn|青qīng|蛙wā|夏xià|着zhuó、zháo、zhāo、zhe|皮pí|地dì、de|就jiù|冬dōng
语文园地五 男nán|女nǚ、rǔ|关guān|正zhèng、zhēng|反fǎn|先xiān|后hòu|内nèi、nà|外wài
K5 对duì|歌gē|雨yǔ、yù|风fēng、fěng|虫chóng、huǐ|清qīng|绿lǜ、lù|桃táo|红hóng、gōng
K6 力lì|尖jiān|尘chén|众zhòng|双shuāng|林lín|森sēn|不bù、fǒu|条tiáo、tiāo|心xīn|金jīn
K7 包bāo|尺chǐ、chě|作zuò|业yè|笔bǐ|刀dāo|宝bǎo|贝bèi|少shǎo、shào|课kè|早zǎo
K8 升shēng|国guó|旗qí|中zhōng、zhòng|们mén|声shēng|起qǐ|多duō|么mó、ma、me、yāo|向xiàng|立lì
语文园地六 老lǎo|师shī|工gōng|厂chǎng、ān、yǎn、hǎn|医yī|院yuàn|生shēng|门mén|卫wèi
K9 船chuán|弯wān|儿ér|两liǎng|头tóu、tou|在zài|里lǐ|看kàn、kān|见jiàn、xiàn|闪shǎn
K10 影yǐng|前qián|常cháng|黑hēi|狗gǒu|左zuǒ|右yòu|它tā|好hǎo、hào|朋péng|友yǒu
K11 件jiàn|有yǒu、yòu|和hé、hè、huó、huò、hú|做zuò|也yě|办bàn|到dào|又yòu|才cái|能néng、nài
语文园地七 爷yé|奶nǎi|叔shū|姐jiě|妹mèi
K12 比bǐ|尾wěi、yǐ|巴bā|谁shuí|长cháng、zhǎng|短duǎn|把bǎ、bà|伞sǎn|兔tù|最zuì|公gōng
K13 喝hē、hè、yè|只zhī、zhǐ|处chǔ、chù|找zhǎo|着zhuó、zháo、zhāo、zhe|许xǔ、hǔ|石shí、dàn|出chū|法fǎ|放fàng|进jìn|高gāo
K14 点diǎn|数shù、shǔ、shuò|彩cǎi|半bàn|空kōng、kòng、kǒng|问wèn|回huí|答dá、dā|方fāng|久jiǔ|更gēng、gèng|长cháng、zhǎng
语文园地八 牛niú|羊yáng、xiáng|爪zhǎo、zhuǎ|旦dàn|拼pīn|音yīn
`;

const writingText = `
一 二 三 上 口 耳 目 手 日 火 田 禾 六 七 八 十 九 王 午 下 去 年
了 子 大 人 可 叶 东 西 竹 马 牙 用 几 四 小 鸟 是 天 女 开 关 先
云 雨 虫 山 水 力 男 土 木 心 尺 本 刀 不 少 中 五 风 立 正 工 厂 门 卫
月 儿 头 里 见 在 我 左 右 和 也 又 才 爸 妈 比 巴 长 公 只 个 多 石 出
来 半 你 有 牛 羊 果 白
`;

const lessonNameMap = {
  '1': '天地人',
  '2': '金木水火土',
  '3': '口耳目手足',
  '4': '日月山川',
  P3: 'b p m f',
  P4: 'd t n l',
  P5: 'g k h',
  P6: 'j q x',
  P7: 'z c s',
  P8: 'zh ch sh r',
  P9: 'y w',
  P10: 'ai ei ui',
  P11: 'ao ou iu',
  P12: 'ie üe er',
  P13: 'an en in un ün',
  P14: 'ang eng ing ong',
  语文园地一: '语文园地一',
  语文园地二: '语文园地二',
  语文园地三: '语文园地三',
  语文园地四: '语文园地四',
  语文园地五: '语文园地五',
  语文园地六: '语文园地六',
  语文园地七: '语文园地七',
  语文园地八: '语文园地八',
  K1: '秋天',
  K2: '江南',
  K3: '雪地里的小画家',
  K4: '四季',
  K5: '对韵歌',
  K6: '日月明',
  K7: '小书包',
  K8: '升国旗',
  K9: '小小的船',
  K10: '影子',
  K11: '两件宝',
  K12: '比尾巴',
  K13: '乌鸦喝水',
  K14: '雨点儿'
};

function parsePinyinToken(token) {
  const matched = token.trim().match(/^([\u4e00-\u9fff])(.+)$/);
  if (!matched) {
    throw new Error('无法解析字条: ' + token);
  }
  const readings = matched[2]
    .split('、')
    .map((item) => item.trim())
    .filter(Boolean);
  return {
    char: matched[1],
    pinyin: readings[0],
    extraPinyin: readings.slice(1)
  };
}

function parseLiteracy() {
  const list = [];
  const seen = new Map();
  sourceText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .forEach((line) => {
      const firstSpace = line.indexOf(' ');
      const lessonKey = line.slice(0, firstSpace);
      const lesson = lessonNameMap[lessonKey] || lessonKey;
      line
        .slice(firstSpace + 1)
        .split('|')
        .forEach((token) => {
          const parsed = parsePinyinToken(token);
          if (seen.has(parsed.char)) {
            const existed = seen.get(parsed.char);
            parsed.extraPinyin.concat([parsed.pinyin]).forEach((reading) => {
              if (reading !== existed.pinyin && existed.extraPinyin.indexOf(reading) === -1) {
                existed.extraPinyin.push(reading);
              }
            });
            return;
          }
          const item = {
            char: parsed.char,
            pinyin: parsed.pinyin,
            extraPinyin: parsed.extraPinyin,
            lesson: lesson,
            writable: false
          };
          seen.set(parsed.char, item);
          list.push(item);
        });
    });
  return list;
}

function parseWritingSet() {
  return new Set(writingText.replace(/\s+/g, '').split(''));
}

function buildFileContent(literacy) {
  const writingSet = parseWritingSet();
  literacy.forEach((item) => {
    item.writable = writingSet.has(item.char);
  });
  const missing = Array.from(writingSet).filter((char) => {
    return !literacy.some((item) => item.char === char);
  });
  if (missing.length) {
    throw new Error('写字表有字不在识字表中: ' + missing.join(''));
  }
  return `/**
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
  const literacyList = ${JSON.stringify(literacy, null, 2)};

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
`;
}

const literacy = parseLiteracy();
const output = buildFileContent(literacy);
const target = path.join(__dirname, '..', 'js', 'data-chars.js');
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, output);
process.stdout.write(
  'literacy=' + literacy.length + ' writing=' + literacy.filter((item) => item.writable).length + '\n'
);
