/**
 * @file dictation.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 默写模块：按组练习、拼音点选、汉字手写，以及重新播放读音
 * @updateTime 2026-12-29
 */

(function (root) {
  const pinyinPool = root.FD_CHAR_DATA.getLiteracyList().map(function (item) {
    return item.pinyin;
  });
  let writingList = [];
  let index = 0;
  let selectedPinyin = '';
  let pad = null;
  let retryUsed = false;
  let pendingCharCorrect = false;
  let score = 0;

  /**
   * 渲染拼音选项
   */
  function renderOptions(item) {
    const box = document.getElementById('fdDictationOptions');
    box.innerHTML = '';
    selectedPinyin = '';
    root.FD_QUIZ_UTILS.buildPinyinOptions(item.pinyin, pinyinPool, 4).forEach(function (pinyin) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'fd-option';
      button.textContent = pinyin;
      button.addEventListener('click', function () {
        selectedPinyin = pinyin;
        Array.prototype.forEach.call(box.children, function (child) {
          child.classList.remove('fd-option--active');
        });
        button.classList.add('fd-option--active');
      });
      box.appendChild(button);
    });
  }

  /**
   * 渲染当前默写题
   */
  function render() {
    const item = writingList[index];
    retryUsed = false;
    pendingCharCorrect = false;
    document.getElementById('fdDictationIndex').textContent = index + 1 + '/' + writingList.length;
    document.getElementById('fdDictationResult').textContent = '';
    document.getElementById('fdDictationResult').className = 'fd-result';
    document.getElementById('fdDictationJudge').hidden = true;
    document.getElementById('fdDictationNext').hidden = true;
    document.getElementById('fdDictationSettings').hidden = true;
    renderOptions(item);
    pad.clear();
    root.FD_SPEECH.speakChar(item.char);
  }

  /**
   * 结束本题并展示结果
   */
  async function finishQuestion(charCorrect) {
    const item = writingList[index];
    const pinyinCorrect = selectedPinyin === item.pinyin;
    const allCorrect = pinyinCorrect && charCorrect;
    if (allCorrect) {
      score += 1;
    }
    const result = document.getElementById('fdDictationResult');
    result.textContent = allCorrect
      ? '做对了'
      : '正确答案：' + item.pinyin + '  ' + item.char;
    result.className = allCorrect ? 'fd-result fd-result--ok' : 'fd-result fd-result--bad';
    document.getElementById('fdDictationJudge').hidden = true;
    document.getElementById('fdDictationSettings').hidden = true;
    document.getElementById('fdDictationNext').hidden = false;
    await root.FD_STORE.savePractice({
      char: item.char,
      pinyin: item.pinyin,
      action: 'dictation',
      pinyinCorrect: pinyinCorrect,
      charCorrect: charCorrect
    });
  }

  /**
   * 提交默写
   */
  async function submit() {
    const item = writingList[index];
    if (!selectedPinyin) {
      document.getElementById('fdDictationResult').textContent = '请先选择拼音';
      return;
    }
    const ocrResult = await root.FD_STORE.recognizeImage(item.char, pad.toImage());
    if (!ocrResult.ok || ocrResult.fallback) {
      document.getElementById('fdDictationResult').textContent =
        (ocrResult.message || '请家长看一看写得对不对') + '。正确答案稍后显示。';
      document.getElementById('fdDictationJudge').hidden = false;
      document.getElementById('fdDictationSettings').hidden = Boolean(root.FD_STORE.state.ocrOk);
      if (!retryUsed) {
        retryUsed = true;
      }
      return;
    }
    pendingCharCorrect = Boolean(ocrResult.matched);
    if (!pendingCharCorrect && !retryUsed) {
      retryUsed = true;
      document.getElementById('fdDictationResult').textContent = '这次没认出来或写得不一样，可以再写一次';
      pad.clear();
      return;
    }
    await finishQuestion(pendingCharCorrect);
  }

  function start(chars) {
    writingList = (chars || []).slice();
    index = 0;
    score = 0;
    if (!writingList.length) {
      return;
    }
    render();
  }

  function bind() {
    pad = root.FD_STROKE.bindCanvas(document.getElementById('fdDictationCanvas'));
    document.getElementById('fdDictationClear').addEventListener('click', function () {
      pad.clear();
    });
    /**
     * 没听清时重新播放当前字读音
     */
    document.getElementById('fdDictationSpeak').addEventListener('click', function () {
      const item = writingList[index];
      root.FD_SPEECH.speakChar(item.char);
    });
    document.getElementById('fdDictationSubmit').addEventListener('click', function () {
      submit();
    });
    document.getElementById('fdDictationRight').addEventListener('click', function () {
      finishQuestion(true);
    });
    document.getElementById('fdDictationWrong').addEventListener('click', function () {
      finishQuestion(false);
    });
    document.getElementById('fdDictationNext').addEventListener('click', function () {
      index += 1;
      if (index >= writingList.length) {
        root.FD_PRACTICE.complete(score, writingList.length);
        return;
      }
      render();
    });
    document.getElementById('fdDictationSettings').addEventListener('click', function () {
      if (root.FD_APP && root.FD_APP.openSettings) {
        root.FD_APP.openSettings();
      }
    });
  }

  root.FD_DICTATION = {
    start: start,
    bind: bind
  };
})(window);
