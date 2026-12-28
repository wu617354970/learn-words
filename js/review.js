/**
 * @file review.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 按错题和未认熟字进行复习
 * @updateTime 2026-12-28
 */

(function (root) {
  let list = [];
  let index = 0;
  let pad = null;

  /**
   * 生成复习列表
   */
  function buildList() {
    const wrongChars = (root.FD_STORE.state.wrong || [])
      .filter(function (item) {
        return !item.mastered;
      })
      .map(function (item) {
        return root.FD_CHAR_DATA.getCharItem(item.char_text);
      })
      .filter(Boolean);
    if (wrongChars.length) {
      return wrongChars;
    }
    const learned = {};
    (root.FD_STORE.state.progress || []).forEach(function (item) {
      learned[item.char_text] = item.read_count;
    });
    return root.FD_CHAR_DATA.getLiteracyList().filter(function (item) {
      return !learned[item.char] || learned[item.char] < 2;
    });
  }

  function render() {
    if (!list.length) {
      document.getElementById('fdReviewIndex').textContent = '没有需要复习的字';
      return;
    }
    const item = list[index];
    document.getElementById('fdReviewIndex').textContent = index + 1 + '/' + list.length;
    document.getElementById('fdReviewPinyin').textContent = item.pinyin;
    root.FD_STROKE.showChar('fdReviewTian', item.char);
    const writable = Boolean(item.writable);
    document.getElementById('fdReviewWriteBox').hidden = !writable;
    document.getElementById('fdReviewClear').hidden = !writable;
    if (writable) {
      pad.clear();
    }
  }

  function start() {
    list = buildList();
    index = 0;
    render();
  }

  function bind() {
    pad = root.FD_STROKE.bindCanvas(document.getElementById('fdReviewCanvas'));
    document.getElementById('fdReviewSpeak').addEventListener('click', function () {
      if (list[index]) {
        root.FD_SPEECH.speakChar(list[index].char);
      }
    });
    document.getElementById('fdReviewStroke').addEventListener('click', function () {
      root.FD_STROKE.animateStroke();
    });
    document.getElementById('fdReviewClear').addEventListener('click', function () {
      pad.clear();
    });
    document.getElementById('fdReviewNext').addEventListener('click', async function () {
      if (!list.length) {
        return;
      }
      const item = list[index];
      await root.FD_STORE.savePractice({
        char: item.char,
        pinyin: item.pinyin,
        action: 'review',
        pinyinCorrect: true,
        charCorrect: true
      });
      index += 1;
      if (index >= list.length) {
        index = 0;
        list = buildList();
      }
      render();
    });
  }

  root.FD_REVIEW = {
    start: start,
    bind: bind
  };
})(window);
