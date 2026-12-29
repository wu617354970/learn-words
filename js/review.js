/**
 * @file review.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 按组复习，并用会了、还不会判断对错
 * @updateTime 2026-12-29
 */

(function (root) {
  let list = [];
  let index = 0;
  let score = 0;
  let pad = null;

  /**
   * 渲染当前复习字
   */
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

  /**
   * 开始一组复习
   */
  function start(chars) {
    list = (chars || []).slice();
    index = 0;
    score = 0;
    render();
  }

  /**
   * 记下会了或还不会，一组做完后进入评价页
   */
  async function judge(known) {
    if (!list.length) {
      return;
    }
    const item = list[index];
    if (known) {
      score += 1;
    }
    await root.FD_STORE.savePractice({
      char: item.char,
      pinyin: item.pinyin,
      action: 'review',
      pinyinCorrect: known,
      charCorrect: known
    });
    index += 1;
    if (index >= list.length) {
      await root.FD_PRACTICE.complete(score, list.length);
      return;
    }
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
    document.getElementById('fdReviewKnown').addEventListener('click', function () {
      judge(true);
    });
    document.getElementById('fdReviewUnknown').addEventListener('click', function () {
      judge(false);
    });
  }

  root.FD_REVIEW = {
    start: start,
    bind: bind
  };
})(window);
