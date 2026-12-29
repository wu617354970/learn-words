/**
 * @file app.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 页面启动、选名字和模块切换
 * @updateTime 2026-12-29
 */

(function (root) {
  const panels = {
    name: 'fdPanelName',
    home: 'fdPanelHome',
    charList: 'fdPanelCharList',
    recognize: 'fdPanelRecognize',
    dictation: 'fdPanelDictation',
    quiz: 'fdPanelQuiz',
    wrongbook: 'fdPanelWrongbook',
    review: 'fdPanelReview',
    record: 'fdPanelRecord',
    settings: 'fdPanelSettings',
    challenge: 'fdPanelChallenge',
    challengeFloors: 'fdPanelChallengeFloors',
    challengePlay: 'fdPanelChallengePlay',
    challengeResult: 'fdPanelChallengeResult',
    practiceGroups: 'fdPanelPracticeGroups',
    practiceResult: 'fdPanelPracticeResult'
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
  async function renderRecord() {
    const progress = root.FD_STORE.state.progress || [];
    const wrong = root.FD_WRONG_UTILS.listedItems(root.FD_STORE.state.wrong || []);
    const challenge = await root.FD_STORE.loadChallenge();
    document.getElementById('fdRecordBody').innerHTML =
      '<p>已记录汉字：' +
      progress.length +
      ' 个</p><p>未掌握错题：' +
      wrong.length +
      ' 个</p><p>识字表：280 字</p><p>写字表：100 字</p><p>听音选字已过 ' +
      challenge.listen.passedMax +
      ' 关</p><p>写字闯关已过 ' +
      challenge.write.passedMax +
      ' 关</p>';
    const practice = await root.FD_STORE.loadPracticeGroups();
    document.getElementById('fdRecordBody').innerHTML +=
      '<p>测试已完成 ' +
      practice.quiz.doneCount +
      ' 组</p><p>默写已完成 ' +
      practice.dictation.doneCount +
      ' 组</p><p>复习已完成 ' +
      practice.review.doneCount +
      ' 组</p>';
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
          root.FD_CHAR_LIST.render();
          showPanel('charList');
          return;
        }
        if (target === 'dictation') {
          root.FD_PRACTICE.open('dictation');
          return;
        }
        if (target === 'quiz') {
          root.FD_PRACTICE.open('quiz');
          return;
        }
        if (target === 'wrongbook') {
          root.FD_WRONGBOOK.render();
        }
        if (target === 'review') {
          root.FD_PRACTICE.open('review');
          return;
        }
        if (target === 'record') {
          renderRecord();
        }
        if (target === 'settings') {
          root.FD_SETTINGS.load();
        }
        if (target === 'challenge') {
          root.FD_CHALLENGE.openModes();
        }
      });
    });

    document.getElementById('fdCharListBack').addEventListener('click', function () {
      showPanel('home');
    });
    document.getElementById('fdRecognizeBack').addEventListener('click', function () {
      root.FD_CHAR_LIST.render();
      showPanel('charList');
    });

    [
      'fdWrongBack',
      'fdRecordBack',
      'fdSettingsBack',
      'fdChallengeBack'
    ].forEach(function (id) {
      document.getElementById(id).addEventListener('click', function () {
        if (id === 'fdChallengeBack' && root.FD_CHALLENGE.clearLockNotice) {
          root.FD_CHALLENGE.clearLockNotice();
        }
        showPanel('home');
      });
    });
    document.getElementById('fdDictationBack').addEventListener('click', function () {
      root.FD_PRACTICE.open('dictation');
    });
    document.getElementById('fdQuizBack').addEventListener('click', function () {
      root.FD_PRACTICE.open('quiz');
    });
    document.getElementById('fdReviewBack').addEventListener('click', function () {
      root.FD_PRACTICE.open('review');
    });
  }

  /**
   * 打开识别设置页
   */
  function openSettings() {
    showPanel('settings');
    root.FD_SETTINGS.load();
  }

  async function start() {
    root.FD_CHAR_LIST.bind(function (targetIndex) {
      showPanel('recognize');
      root.FD_RECOGNIZE.start(targetIndex);
    });
    root.FD_RECOGNIZE.bind();
    root.FD_DICTATION.bind();
    root.FD_QUIZ.bind();
    root.FD_WRONGBOOK.bind();
    root.FD_REVIEW.bind();
    root.FD_SETTINGS.bind();
    root.FD_CHALLENGE.bind();
    root.FD_PRACTICE.bind();
    bindNav();
    await root.FD_STORE.loadHealth();
    showPanel('name');
  }

  root.FD_APP = {
    openSettings: openSettings,
    showPanel: showPanel
  };

  start();
})(window);
