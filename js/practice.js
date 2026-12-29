/**
 * @file practice.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-29
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 测试、默写、复习的选组和结束评价。默写按识字表分组
 * @updateTime 2026-12-29
 */

(function (root) {
  const utils = root.FD_PRACTICE_UTILS;
  const moduleLabel = { quiz: '测试', dictation: '默写', review: '复习' };
  let currentModule = 'quiz';
  let currentGroupNo = 1;
  let currentGroups = [];
  let summary = utils.summarize([]);

  /**
   * 按当前需要复习的字，依课本顺序排列
   */
  function buildReviewList() {
    const literacy = root.FD_CHAR_DATA.getLiteracyList();
    const order = {};
    literacy.forEach(function (item, index) {
      order[item.char] = index;
    });
    const wrongChars = root.FD_WRONG_UTILS.listedItems(root.FD_STORE.state.wrong || [])
      .map(function (item) {
        return root.FD_CHAR_DATA.getCharItem(item.char_text);
      })
      .filter(Boolean);
    let list = wrongChars;
    if (!list.length) {
      const learned = {};
      (root.FD_STORE.state.progress || []).forEach(function (item) {
        learned[item.char_text] = item.read_count;
      });
      list = literacy.filter(function (item) {
        return !learned[item.char] || learned[item.char] < 2;
      });
    }
    return list.slice().sort(function (left, right) {
      return order[left.char] - order[right.char];
    });
  }

  /**
   * 读取当前模块的分组
   */
  function loadGroups(moduleName) {
    if (moduleName === 'dictation') {
      return utils.buildGroups(root.FD_CHAR_DATA.getLiteracyList());
    }
    if (moduleName === 'review') {
      return utils.buildGroups(buildReviewList());
    }
    return utils.buildGroups(root.FD_CHAR_DATA.getLiteracyList());
  }

  /**
   * 渲染选组列表
   */
  function renderGroups() {
    const box = document.getElementById('fdPracticeGroups');
    const moduleSummary = summary[currentModule] || { groups: {} };
    document.getElementById('fdPracticeGroupsTitle').textContent = moduleLabel[currentModule] + '选组';
    box.innerHTML = '';
    if (!currentGroups.length) {
      document.getElementById('fdPracticeGroupsHint').textContent = '现在没有需要复习的字，先去认字或把错题练熟。';
      return;
    }
    document.getElementById('fdPracticeGroupsHint').textContent = '每组最多 25 个字，可以自己选一组。';
    currentGroups.forEach(function (group) {
      const stat = moduleSummary.groups[group.groupNo];
      const button = document.createElement('button');
      button.type = 'button';
      button.className = stat ? 'fd-group fd-group--done' : 'fd-group';
      const score = stat
        ? '已完成 · ' +
          utils.starText(stat.bestStars) +
          ' · 最好 ' +
          Math.round(stat.bestAccuracy * 100) +
          '%'
        : '还没做过';
      const easyWrong = root.FD_WRONG_UTILS.groupHasListedWrong(
        group.chars,
        root.FD_STORE.state.wrong
      );
      button.innerHTML =
        '<span class="fd-group__title">第 ' +
        group.groupNo +
        ' 组</span><span class="fd-group__label">' +
        group.label +
        ' · ' +
        group.chars.length +
        ' 字</span><span class="fd-group__score">' +
        score +
        '</span>' +
        (easyWrong ? '<span class="fd-group__wrong">有易错字</span>' : '');
      button.addEventListener('click', function () {
        startGroup(group.groupNo);
      });
      box.appendChild(button);
    });
  }

  /**
   * 打开某个模块的选组页
   */
  async function open(moduleName) {
    currentModule = moduleName;
    currentGroups = loadGroups(moduleName);
    summary = await root.FD_STORE.loadPracticeGroups();
    renderGroups();
    root.FD_APP.showPanel('practiceGroups');
  }

  /**
   * 开始某一组
   */
  function startGroup(groupNo) {
    const group = currentGroups[groupNo - 1];
    if (!group) {
      return;
    }
    currentGroupNo = groupNo;
    if (currentModule === 'dictation') {
      root.FD_DICTATION.start(group.chars);
      root.FD_APP.showPanel('dictation');
      return;
    }
    if (currentModule === 'review') {
      root.FD_REVIEW.start(group.chars);
      root.FD_APP.showPanel('review');
      return;
    }
    root.FD_QUIZ.start(group.chars);
    root.FD_APP.showPanel('quiz');
  }

  /**
   * 一组做完后保存成绩并显示评价
   */
  async function complete(correctCount, total) {
    const accuracy = total ? correctCount / total : 0;
    const stars = utils.starsOf(accuracy);
    await root.FD_STORE.savePracticeGroup({
      module: currentModule,
      groupNo: currentGroupNo,
      correctCount: correctCount,
      total: total
    });
    document.getElementById('fdPracticeResultCheer').textContent = utils.cheerOf(stars);
    document.getElementById('fdPracticeResultStars').textContent = utils.starText(stars);
    document.getElementById('fdPracticeResultBody').textContent =
      moduleLabel[currentModule] +
      ' · 第 ' +
      currentGroupNo +
      ' 组。答对 ' +
      correctCount +
      ' / ' +
      total +
      '。正确率 ' +
      Math.round(accuracy * 100) +
      '%';
    document.getElementById('fdPracticeResultTip').textContent = utils.tipOf(accuracy);
    root.FD_APP.showPanel('practiceResult');
  }

  function bind() {
    document.getElementById('fdPracticeGroupsBack').addEventListener('click', function () {
      root.FD_APP.showPanel('home');
    });
    document.getElementById('fdPracticeResultGroups').addEventListener('click', function () {
      open(currentModule);
    });
    document.getElementById('fdPracticeResultRetry').addEventListener('click', function () {
      startGroup(currentGroupNo);
    });
  }

  root.FD_PRACTICE = {
    open: open,
    complete: complete,
    bind: bind
  };
})(window);
