/**
 * @file app.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 页面启动、选名字和模块切换
 * @updateTime 2026-12-28
 */

(function (root) {
  const panels = {
    name: 'fdPanelName',
    home: 'fdPanelHome',
    recognize: 'fdPanelRecognize',
    dictation: 'fdPanelDictation',
    quiz: 'fdPanelQuiz',
    wrongbook: 'fdPanelWrongbook',
    review: 'fdPanelReview',
    record: 'fdPanelRecord'
  };

  /**
   * 切换面板
   */
  function showPanel(name) {
    Object.keys(panels).forEach(function (key) {
      document.getElementById(panels[key]).hidden = key !== name;
    });
  }

  /**
   * 渲染学习记录
   */
  function renderRecord() {
    const progress = root.FD_STORE.state.progress || [];
    const wrong = (root.FD_STORE.state.wrong || []).filter(function (item) {
      return !item.mastered;
    });
    document.getElementById('fdRecordBody').innerHTML =
      '<p>已记录汉字：' +
      progress.length +
      ' 个</p><p>未掌握错题：' +
      wrong.length +
      ' 个</p><p>识字表：280 字</p><p>写字表：100 字</p>';
  }

  /**
   * 绑定返回和首页入口
   */
  function bindNav() {
    document.getElementById('fdNameSubmit').addEventListener('click', async function () {
      const name = document.getElementById('fdNameInput').value;
      if (!String(name || '').trim()) {
        root.FD_STORE.showNotice('请先填写名字');
        return;
      }
      await root.FD_STORE.enterStudent(name);
      showPanel('home');
    });

    document.querySelectorAll('[data-go]').forEach(function (button) {
      button.addEventListener('click', function () {
        const target = button.getAttribute('data-go');
        showPanel(target);
        if (target === 'recognize') {
          root.FD_RECOGNIZE.start();
        }
        if (target === 'dictation') {
          root.FD_DICTATION.start();
        }
        if (target === 'quiz') {
          root.FD_QUIZ.start();
        }
        if (target === 'wrongbook') {
          root.FD_WRONGBOOK.render();
        }
        if (target === 'review') {
          root.FD_REVIEW.start();
        }
        if (target === 'record') {
          renderRecord();
        }
      });
    });

    [
      'fdRecognizeBack',
      'fdDictationBack',
      'fdQuizBack',
      'fdWrongBack',
      'fdReviewBack',
      'fdRecordBack'
    ].forEach(function (id) {
      document.getElementById(id).addEventListener('click', function () {
        showPanel('home');
      });
    });
  }

  async function start() {
    root.FD_RECOGNIZE.bind();
    root.FD_DICTATION.bind();
    root.FD_QUIZ.bind();
    root.FD_WRONGBOOK.bind();
    root.FD_REVIEW.bind();
    bindNav();
    await root.FD_STORE.loadHealth();
    showPanel('name');
  }

  start();
})(window);
