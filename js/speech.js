/**
 * @file speech.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 使用浏览器朗读汉字
 * @updateTime 2026-12-28
 */

(function (root) {
  /**
   * 朗读一个汉字
   */
  function speakChar(charText) {
    if (!root.speechSynthesis) {
      root.FD_STORE.showNotice('这台设备暂时不能朗读');
      return;
    }
    root.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(charText);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.8;
    root.speechSynthesis.speak(utterance);
  }

  root.FD_SPEECH = {
    speakChar: speakChar
  };
})(window);
