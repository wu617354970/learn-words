/**
 * @file wrongbook.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 错题库展示：字块列出容易错的字，可按次数或最近错误排序
 * @updateTime 2026-12-29
 */

(function (root) {
  let sortByCount = true;

  /**
   * 渲染当前错题库中的字块
   */
  function render() {
    const list = document.getElementById('fdWrongList');
    const rows = root.FD_WRONG_UTILS.listedItems(root.FD_STORE.state.wrong || []);
    rows.sort(function (a, b) {
      if (sortByCount) {
        return b.wrong_count - a.wrong_count;
      }
      return String(b.last_wrong_at).localeCompare(String(a.last_wrong_at));
    });
    list.innerHTML = '';
    if (!rows.length) {
      const empty = document.createElement('li');
      empty.className = 'fd-wrong__empty';
      empty.textContent = '现在没有容易错的字';
      list.appendChild(empty);
      return;
    }
    rows.forEach(function (item) {
      const li = document.createElement('li');
      li.className = 'fd-wrong__item';
      li.innerHTML =
        '<span class="fd-wrong__char">' +
        item.char_text +
        '</span><span class="fd-wrong__pinyin">' +
        item.pinyin +
        '</span><span class="fd-wrong__count">错' +
        item.wrong_count +
        '次</span>';
      li.addEventListener('click', function () {
        root.FD_SPEECH.speakChar(item.char_text);
      });
      list.appendChild(li);
    });
  }

  function bind() {
    document.getElementById('fdWrongSort').addEventListener('click', function () {
      sortByCount = !sortByCount;
      render();
    });
  }

  root.FD_WRONGBOOK = {
    render: render,
    bind: bind
  };
})(window);
