/**
 * @file char-list.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 识字表全量列表，按课文分组，点选后进入该字学习
 * @updateTime 2026-12-28
 */

(function (root) {
  const list = root.FD_CHAR_DATA.getLiteracyList();
  let onPick = null;

  /**
   * 判断这个字是否已经认过
   */
  function hasRead(charText) {
    const progress = root.FD_STORE.state.progress || [];
    return progress.some(function (item) {
      return item.char_text === charText && item.read_count > 0;
    });
  }

  /**
   * 渲染一个汉字按钮
   */
  function createCharButton(item, index) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = hasRead(item.char)
      ? 'fd-char-list__item fd-char-list__item--read'
      : 'fd-char-list__item';
    button.setAttribute('data-index', String(index));

    const charNode = document.createElement('span');
    charNode.className = 'fd-char-list__char';
    charNode.textContent = item.char;

    const pinyinNode = document.createElement('span');
    pinyinNode.className = 'fd-char-list__pinyin';
    pinyinNode.textContent = item.pinyin;

    button.appendChild(charNode);
    button.appendChild(pinyinNode);
    return button;
  }

  /**
   * 按课文渲染全量识字表
   */
  function render() {
    const body = document.getElementById('fdCharListBody');
    const lessons = root.FD_CHAR_DATA.getLessons();
    body.innerHTML = '';
    document.getElementById('fdCharListCount').textContent = '识字表 ' + list.length + ' 字';

    lessons.forEach(function (lesson) {
      const section = document.createElement('section');
      section.className = 'fd-char-list__lesson';

      const title = document.createElement('h3');
      title.className = 'fd-char-list__title';
      title.textContent = lesson;
      section.appendChild(title);

      const grid = document.createElement('div');
      grid.className = 'fd-char-list__grid';
      list.forEach(function (item, index) {
        if (item.lesson === lesson) {
          grid.appendChild(createCharButton(item, index));
        }
      });
      section.appendChild(grid);
      body.appendChild(section);
    });
  }

  /**
   * 绑定点选
   */
  function bind(pickHandler) {
    onPick = pickHandler;
    document.getElementById('fdCharListBody').addEventListener('click', function (event) {
      const button = event.target.closest('.fd-char-list__item');
      if (!button || !onPick) {
        return;
      }
      onPick(Number(button.getAttribute('data-index')));
    });
  }

  root.FD_CHAR_LIST = {
    render: render,
    bind: bind
  };
})(window);
