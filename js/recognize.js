/**
 * @file recognize.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 认字模块
 * @updateTime 2026-12-28
 */

(function (root) {
  const list = root.FD_CHAR_DATA.getLiteracyList();
  let index = 0;

  /**
   * 渲染当前认字
   */
  function render() {
    const item = list[index];
    document.getElementById('fdRecognizeLesson').textContent =
      item.lesson + '  ' + (index + 1) + '/' + list.length;
    document.getElementById('fdRecognizePinyin').textContent = item.extraPinyin.length
      ? item.pinyin + '  ' + item.extraPinyin.join(' ')
      : item.pinyin;
    root.FD_STROKE.showChar('fdRecognizeTian', item.char);
    root.FD_STORE.savePractice({
      char: item.char,
      pinyin: item.pinyin,
      action: 'read',
      pinyinCorrect: true,
      charCorrect: true
    });
  }

  /**
   * 打开认字页，可指定从第几个字开始
   */
  function start(targetIndex) {
    const nextIndex = Number(targetIndex);
    if (Number.isInteger(nextIndex) && nextIndex >= 0 && nextIndex < list.length) {
      index = nextIndex;
    } else {
      index = 0;
    }
    render();
  }

  function bind() {
    document.getElementById('fdRecognizeSpeak').addEventListener('click', function () {
      root.FD_SPEECH.speakChar(list[index].char);
    });
    document.getElementById('fdRecognizeStroke').addEventListener('click', function () {
      root.FD_STROKE.animateStroke();
    });
    document.getElementById('fdRecognizePrev').addEventListener('click', function () {
      index = (index - 1 + list.length) % list.length;
      render();
    });
    document.getElementById('fdRecognizeNext').addEventListener('click', function () {
      index = (index + 1) % list.length;
      render();
    });
  }

  root.FD_RECOGNIZE = {
    start: start,
    bind: bind
  };
})(window);
