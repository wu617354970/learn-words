/**
 * @file challenge.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-29
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 闯关：听音选字、写字选拼音、楼层解锁和成绩鼓励
 * @updateTime 2026-12-29
 */

(function (root) {
  const utils = root.FD_CHALLENGE_UTILS;
  const levels = utils.buildLevels(root.FD_CHAR_DATA.getLiteracyList());
  const charPool = root.FD_CHAR_DATA.getLiteracyList().map(function (item) {
    return item.char;
  });
  const pinyinPool = root.FD_CHAR_DATA.getLiteracyList().map(function (item) {
    return item.pinyin;
  });
  const modeLabel = { listen: '听音选字', write: '写字闯关' };
  const difficultyLabel = { easy: '简单', basic: '基础', hard: '困难' };
  let mode = 'listen';
  let summary = utils.summarize([]);
  let session = null;
  let timerId = null;
  let feedbackTimer = null;
  let pad = null;
  let pendingLevel = 0;

  /**
   * 把秒数显示成分秒
   */
  function formatClock(totalSeconds) {
    const safe = Math.max(0, totalSeconds);
    const minutes = Math.floor(safe / 60);
    const seconds = safe % 60;
    return String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
  }

  /**
   * 把最好成绩显示成孩子能看懂的句子
   */
  function formatBest(stat) {
    if (!stat || !stat.passed) {
      return '还没通过';
    }
    const percent = Math.round(stat.bestAccuracy * 100) + '%';
    const minutes = Math.floor(stat.bestSeconds / 60);
    const seconds = stat.bestSeconds % 60;
    return '最好 ' + percent + ' · ' + minutes + '分' + seconds + '秒';
  }

  /**
   * 找到某一关的历史最好成绩
   */
  function findStat(level) {
    const list = (summary[mode] && summary[mode].levels) || [];
    for (let i = 0; i < list.length; i += 1) {
      if (list[i].level === level) {
        return list[i];
      }
    }
    return null;
  }

  /**
   * 读取服务器上的闯关汇总
   */
  async function refreshSummary() {
    summary = await root.FD_STORE.loadChallenge();
  }

  /**
   * 离开楼层后清掉锁定提示，并恢复原来的服务提示
   */
  function clearLockNotice() {
    const notice = document.getElementById('fdNotice');
    if (notice.textContent === '先通过上一关') {
      root.FD_STORE.loadHealth();
    }
  }

  /**
   * 渲染 14 层楼，第 1 关在最下面
   */
  function renderFloors() {
    const box = document.getElementById('fdChallengeFloors');
    const passedMax = summary[mode].passedMax;
    document.getElementById('fdChallengeFloorsTitle').textContent = modeLabel[mode];
    box.innerHTML = '';
    levels.forEach(function (level) {
      const unlocked = utils.isUnlocked(passedMax, level.level);
      const stat = findStat(level.level);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'fd-floor';
      if (!unlocked) {
        button.className += ' fd-floor--locked';
      } else if (stat && stat.passed) {
        button.className += ' fd-floor--passed';
      }
      button.innerHTML =
        '<span class="fd-floor__title">第 ' +
        level.level +
        ' 关</span><span class="fd-floor__lesson">' +
        level.lessonLabel +
        '</span><span class="fd-floor__score">' +
        (unlocked ? formatBest(stat) : '先通过上一关') +
        '</span>';
      button.addEventListener('click', function () {
        if (!unlocked) {
          root.FD_STORE.showNotice('先通过上一关');
          return;
        }
        clearLockNotice();
        pendingLevel = level.level;
        document.getElementById('fdChallengeDifficulty').hidden = false;
        document.getElementById('fdChallengeDifficultyText').textContent =
          '第 ' + level.level + ' 关，选择难度';
      });
      box.appendChild(button);
    });
  }

  /**
   * 停止倒计时和延时反馈
   */
  function stopTimers() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    if (feedbackTimer) {
      clearTimeout(feedbackTimer);
      feedbackTimer = null;
    }
  }

  /**
   * 更新剩余时间，到点就结束
   */
  function tick() {
    if (!session || session.finished) {
      return;
    }
    const elapsed = Math.floor((Date.now() - session.startedAt) / 1000);
    const remain = session.limit - elapsed;
    document.getElementById('fdChallengeTimer').textContent = formatClock(remain);
    if (remain <= 0) {
      finish({ timedOut: true, abandoned: false });
    }
  }

  /**
   * 渲染当前题目
   */
  function renderQuestion() {
    const item = session.questions[session.index];
    session.retryUsed = false;
    session.selectedPinyin = '';
    session.manualJudge = '';
    renderManualButtons();
    document.getElementById('fdChallengeProgress').textContent =
      session.index + 1 + '/' + session.questions.length;
    document.getElementById('fdChallengeFeedback').textContent = '';
    document.getElementById('fdChallengeFeedback').className = 'fd-result';
    const box = document.getElementById('fdChallengeOptions');
    box.innerHTML = '';
    if (session.mode === 'listen') {
      document.getElementById('fdChallengeHint').textContent = '听一听，选出这个字。';
      document.getElementById('fdChallengeWrite').hidden = true;
      buildCharChoices(item.char).forEach(function (charText) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'fd-option fd-option--char';
        button.textContent = charText;
        button.addEventListener('click', function () {
          chooseChar(charText, button);
        });
        box.appendChild(button);
      });
    } else {
      document.getElementById('fdChallengeHint').textContent = '听一听，写出这个字，再选出拼音。';
      document.getElementById('fdChallengeWrite').hidden = false;
      pad.clear();
      root.FD_QUIZ_UTILS.buildHardPinyinOptions(item.pinyin, pinyinPool, 4).forEach(function (pinyin) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'fd-option';
        button.textContent = pinyin;
        button.addEventListener('click', function () {
          session.selectedPinyin = pinyin;
          Array.prototype.forEach.call(box.children, function (child) {
            child.classList.remove('fd-option--active');
          });
          button.classList.add('fd-option--active');
        });
        box.appendChild(button);
      });
    }
    root.FD_SPEECH.speakChar(item.char);
  }

  /**
   * 生成四个汉字选项，不带拼音
   */
  function buildCharChoices(answer) {
    const pool = charPool.filter(function (charText) {
      return charText !== answer;
    });
    const distractors = root.FD_QUIZ_UTILS.pickRandom(pool, 3);
    return root.FD_QUIZ_UTILS.pickRandom([answer].concat(distractors), 4);
  }

  /**
   * 进入下一题或结束本关
   */
  function advance(correct) {
    if (!session || session.finished) {
      return;
    }
    if (correct) {
      session.correctCount += 1;
    }
    session.index += 1;
    if (session.index >= session.questions.length) {
      finish({ timedOut: false, abandoned: false });
      return;
    }
    renderQuestion();
  }

  /**
   * 听音选字只允许点一次
   */
  function chooseChar(charText, button) {
    if (!session || session.finished || session.answering) {
      return;
    }
    session.answering = true;
    const item = session.questions[session.index];
    const correct = charText === item.char;
    const feedback = document.getElementById('fdChallengeFeedback');
    feedback.textContent = correct ? '对了' : '错了';
    feedback.className = correct ? 'fd-result fd-result--ok' : 'fd-result fd-result--bad';
    button.classList.add(correct ? 'fd-option--right' : 'fd-option--wrong');
    feedbackTimer = setTimeout(function () {
      session.answering = false;
      advance(correct);
    }, 450);
  }

  /**
   * 刷新人工判断按钮的选中状态
   */
  function renderManualButtons() {
    const right = document.getElementById('fdChallengeManualRight');
    const wrong = document.getElementById('fdChallengeManualWrong');
    right.className =
      session && session.manualJudge === 'right'
        ? 'fd-btn fd-manual__btn fd-manual__btn--active'
        : 'fd-btn fd-manual__btn';
    wrong.className =
      session && session.manualJudge === 'wrong'
        ? 'fd-btn fd-manual__btn fd-manual__btn--active'
        : 'fd-btn fd-manual__btn';
  }

  /**
   * 记录家长对汉字的人工判断，允许改判
   */
  function setManualJudge(value) {
    if (!session || session.finished || session.answering) {
      return;
    }
    session.manualJudge = session.manualJudge === value ? '' : value;
    renderManualButtons();
  }

  /**
   * 按对错显示反馈并进入下一题
   */
  function showWriteResult(correct) {
    const feedback = document.getElementById('fdChallengeFeedback');
    feedback.textContent = correct ? '对了' : '错了';
    feedback.className = correct ? 'fd-result fd-result--ok' : 'fd-result fd-result--bad';
    feedbackTimer = setTimeout(function () {
      session.answering = false;
      advance(correct);
    }, 450);
  }

  /**
   * 写字闯关：拼音和汉字都对才算对
   */
  async function submitWrite() {
    if (!session || session.finished || session.answering) {
      return;
    }
    const item = session.questions[session.index];
    const feedback = document.getElementById('fdChallengeFeedback');
    if (!session.selectedPinyin) {
      feedback.textContent = '请先选择拼音';
      return;
    }
    if (session.manualJudge) {
      session.answering = true;
      const judged = utils.judgeWrite({
        selectedPinyin: session.selectedPinyin,
        answerPinyin: item.pinyin,
        manual: session.manualJudge
      });
      showWriteResult(judged.correct);
      return;
    }
    session.answering = true;
    const recognized = await root.FD_STORE.recognizeImage(item.char, pad.toImage());
    if (!session || session.finished) {
      return;
    }
    if ((!recognized.ok || recognized.fallback) && !session.retryUsed) {
      session.retryUsed = true;
      session.answering = false;
      feedback.textContent = '这次没认出来，可以再写一次';
      feedback.className = 'fd-result';
      pad.clear();
      return;
    }
    const charCorrect = Boolean(recognized.ok && !recognized.fallback && recognized.matched);
    const pinyinCorrect = session.selectedPinyin === item.pinyin;
    showWriteResult(charCorrect && pinyinCorrect);
  }

  /**
   * 开始某一关
   */
  function startLevel(levelNo, difficulty) {
    const level = levels[levelNo - 1];
    clearLockNotice();
    stopTimers();
    session = {
      mode: mode,
      level: levelNo,
      difficulty: difficulty,
      limit: utils.getTimeLimit(mode, difficulty),
      startedAt: Date.now(),
      questions: root.FD_QUIZ_UTILS.pickRandom(level.chars, level.chars.length),
      index: 0,
      correctCount: 0,
      retryUsed: false,
      selectedPinyin: '',
      answering: false,
      finished: false
    };
    document.getElementById('fdChallengeDifficulty').hidden = true;
    root.FD_APP.showPanel('challengePlay');
    document.getElementById('fdChallengeTimer').textContent = formatClock(session.limit);
    renderQuestion();
    timerId = setInterval(tick, 250);
  }

  /**
   * 结算本关并保存
   */
  async function finish(flags) {
    if (!session || session.finished) {
      return;
    }
    session.finished = true;
    stopTimers();
    const elapsed = Math.floor((Date.now() - session.startedAt) / 1000);
    const settled = utils.settle({
      correctCount: session.correctCount,
      total: session.questions.length,
      timedOut: flags.timedOut,
      abandoned: flags.abandoned
    });
    const saved = await root.FD_STORE.saveChallenge({
      mode: session.mode,
      levelNo: session.level,
      difficulty: session.difficulty,
      elapsedSeconds: flags.timedOut ? session.limit : elapsed,
      correctCount: settled.correctCount,
      timedOut: flags.timedOut,
      abandoned: flags.abandoned
    });
    if (saved && saved.data) {
      summary = saved.data;
    }
    renderResult(settled, flags, flags.timedOut ? session.limit : elapsed);
  }

  /**
   * 关掉结算鼓励弹层
   */
  function hideCheer() {
    document.getElementById('fdChallengeCheer').hidden = true;
  }

  /**
   * 弹出本关鼓励话，并写上用时
   */
  function showCheer(cheer, elapsedSeconds) {
    const overlay = document.getElementById('fdChallengeCheer');
    overlay.className = 'fd-cheer fd-cheer--' + cheer.tone;
    document.getElementById('fdChallengeCheerTitle').textContent = cheer.popup;
    document.getElementById('fdChallengeCheerTime').textContent =
      '这次用了 ' + utils.formatElapsed(elapsedSeconds);
    overlay.hidden = false;
    document.getElementById('fdChallengeCheerClose').focus();
  }

  /**
   * 显示本关结果
   */
  function renderResult(settled, flags, elapsedSeconds) {
    const title = document.getElementById('fdChallengeResultTitle');
    const body = document.getElementById('fdChallengeResultBody');
    const cheer = utils.cheer(settled, flags);
    title.textContent = settled.passed ? '通过' : '失败';
    title.className = settled.passed
      ? 'fd-panel__title fd-result--ok'
      : 'fd-panel__title fd-result--bad';
    let reason = '正确率 ' + Math.round(settled.accuracy * 100) + '%';
    if (flags.timedOut) {
      reason = '时间到。' + reason;
    } else if (flags.abandoned) {
      reason = '中途退出。' + reason;
    }
    document.getElementById('fdChallengeResultCheer').textContent = cheer.popup;
    document.getElementById('fdChallengeResultCheer').className = settled.passed
      ? 'fd-result fd-result--ok'
      : 'fd-result fd-result--bad';
    body.textContent =
      modeLabel[session.mode] +
      ' · 第 ' +
      session.level +
      ' 关 · ' +
      difficultyLabel[session.difficulty] +
      '。' +
      reason +
      '。答对 ' +
      settled.correctCount +
      ' / ' +
      settled.total;
    document.getElementById('fdChallengeResultTime').textContent =
      '用时 ' + utils.formatElapsed(elapsedSeconds);
    showCheer(cheer, elapsedSeconds);
    document.getElementById('fdChallengeResultNext').hidden = !(
      settled.passed && session.level < levels.length
    );
    root.FD_APP.showPanel('challengeResult');
  }

  /**
   * 打开模式选择
   */
  function openModes() {
    clearLockNotice();
    root.FD_APP.showPanel('challenge');
  }

  /**
   * 打开当前模式的楼层
   */
  async function openFloors(nextMode) {
    clearLockNotice();
    mode = nextMode;
    pendingLevel = 0;
    document.getElementById('fdChallengeDifficulty').hidden = true;
    await refreshSummary();
    renderFloors();
    root.FD_APP.showPanel('challengeFloors');
  }

  function bind() {
    pad = root.FD_STROKE.bindCanvas(document.getElementById('fdChallengeCanvas'));
    document.getElementById('fdChallengeListen').addEventListener('click', function () {
      openFloors('listen');
    });
    document.getElementById('fdChallengeWriteMode').addEventListener('click', function () {
      openFloors('write');
    });
    document.getElementById('fdChallengeFloorsBack').addEventListener('click', function () {
      openModes();
    });
    document.querySelectorAll('[data-difficulty]').forEach(function (button) {
      button.addEventListener('click', function () {
        if (!pendingLevel) {
          return;
        }
        startLevel(pendingLevel, button.getAttribute('data-difficulty'));
      });
    });
    document.getElementById('fdChallengeSpeak').addEventListener('click', function () {
      if (!session || session.finished) {
        return;
      }
      root.FD_SPEECH.speakChar(session.questions[session.index].char);
    });
    document.getElementById('fdChallengeClear').addEventListener('click', function () {
      pad.clear();
    });
    document.getElementById('fdChallengeManualRight').addEventListener('click', function () {
      setManualJudge('right');
    });
    document.getElementById('fdChallengeManualWrong').addEventListener('click', function () {
      setManualJudge('wrong');
    });
    document.getElementById('fdChallengeSubmit').addEventListener('click', function () {
      submitWrite();
    });
    document.getElementById('fdChallengeQuit').addEventListener('click', function () {
      finish({ timedOut: false, abandoned: true });
    });
    document.getElementById('fdChallengeCheerClose').addEventListener('click', function () {
      hideCheer();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        hideCheer();
      }
    });
    document.getElementById('fdChallengeResultFloors').addEventListener('click', function () {
      hideCheer();
      openFloors(mode);
    });
    document.getElementById('fdChallengeResultRetry').addEventListener('click', function () {
      hideCheer();
      startLevel(session.level, session.difficulty);
    });
    document.getElementById('fdChallengeResultNext').addEventListener('click', function () {
      hideCheer();
      pendingLevel = session.level + 1;
      document.getElementById('fdChallengeDifficulty').hidden = false;
      document.getElementById('fdChallengeDifficultyText').textContent =
        '第 ' + pendingLevel + ' 关，选择难度';
      renderFloors();
      root.FD_APP.showPanel('challengeFloors');
    });
  }

  root.FD_CHALLENGE = {
    openModes: openModes,
    clearLockNotice: clearLockNotice,
    bind: bind
  };
})(window);
