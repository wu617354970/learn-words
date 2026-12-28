/**
 * @file grade.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 比较手写识别结果和目标汉字
 * @updateTime 2026-12-28
 */

/**
 * 去掉空白后判断识别文字是否就是目标字
 */
function isRecognizedMatch(targetChar, recognizedText) {
  const cleaned = String(recognizedText || '').replace(/\s+/g, '');
  if (!cleaned) {
    return false;
  }
  return cleaned === targetChar || cleaned.indexOf(targetChar) === 0;
}

module.exports = {
  isRecognizedMatch: isRecognizedMatch
};
