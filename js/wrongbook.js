/**
 * @file wrongbook.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 错题库展示
 * @updateTime 2026-12-28
 */

(function (root) {
  let sortByCount = false;

  /**
   * 渲染未掌握错题
   */
  function render() {
    const list = document.getElementById('fdWrongList');
    const rows = (root.FD_STORE.state.wrong || []).filter(function (item) {
      return !item.mastered;
    });
    rows.sort(function (a, b) {
      if (sortByCount) {
        return b.wrong_count - a.wrong_count;
      }
      return String(b.last_wrong_at).localeCompare(String(a.last_wrong_at));
    });
    list.innerHTML = '';
    if (!rows.length) {
      const empty = document.createElement('li');
      empty.className = 'fd-wrong__item';
      empty.textContent = '现在没有错题';
      list.appendChild(empty);
      return;
    }
    rows.forEach(function (item) {
      const li = document.createElement('li');
      li.className = 'fd-wrong__item';
      li.textContent = item.char_text + '  ' + item.pinyin + '  错' + item.wrong_count + '次';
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
