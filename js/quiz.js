/**
 * @file quiz.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 随机抽取 100 字测试
 * @updateTime 2026-12-28
 */

(function (root) {
  const pinyinPool = root.FD_CHAR_DATA.getLiteracyList().map(function (item) {
    return item.pinyin;
  });
  let questions = [];
  let index = 0;
  let selectedPinyin = '';
  let score = 0;
  let pad = null;

  function renderOptions(item) {
    const box = document.getElementById('fdQuizOptions');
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

  function render() {
    const item = questions[index];
    document.getElementById('fdQuizIndex').textContent = index + 1 + '/100';
    document.getElementById('fdQuizPinyin').textContent = item.pinyin;
    document.getElementById('fdQuizAnswer').hidden = true;
    document.getElementById('fdQuizResult').textContent = '';
    renderOptions(item);
    pad.clear();
  }

  function start() {
    questions = root.FD_QUIZ_UTILS.pickRandom(root.FD_CHAR_DATA.getLiteracyList(), 100);
    index = 0;
    score = 0;
    render();
  }

  async function judge(charCorrect) {
    const item = questions[index];
    const pinyinCorrect = selectedPinyin === item.pinyin;
    if (pinyinCorrect && charCorrect) {
      score += 1;
    }
    await root.FD_STORE.savePractice({
      char: item.char,
      pinyin: item.pinyin,
      action: 'quiz',
      pinyinCorrect: pinyinCorrect,
      charCorrect: charCorrect
    });
    index += 1;
    if (index >= questions.length) {
      document.getElementById('fdQuizAnswer').hidden = true;
      document.getElementById('fdQuizResult').textContent = '测试结束，得分 ' + score + ' / 100';
      return;
    }
    render();
  }

  function bind() {
    pad = root.FD_STROKE.bindCanvas(document.getElementById('fdQuizCanvas'));
    document.getElementById('fdQuizClear').addEventListener('click', function () {
      pad.clear();
    });
    document.getElementById('fdQuizSubmit').addEventListener('click', function () {
      if (!selectedPinyin) {
        document.getElementById('fdQuizResult').textContent = '请先选择拼音';
        return;
      }
      const item = questions[index];
      document.getElementById('fdQuizAnswer').hidden = false;
      document.getElementById('fdQuizAnswerChar').textContent = item.char;
      document.getElementById('fdQuizAnswerPinyin').textContent = item.pinyin;
    });
    document.getElementById('fdQuizRight').addEventListener('click', function () {
      judge(true);
    });
    document.getElementById('fdQuizWrong').addEventListener('click', function () {
      judge(false);
    });
  }

  root.FD_QUIZ = {
    start: start,
    bind: bind
  };
})(window);
