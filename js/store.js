/**
 * @file store.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 当前学生、进度和接口请求
 * @updateTime 2026-12-29
 */

(function (root) {
  const state = {
    name: '',
    progress: [],
    wrong: [],
    dbOk: false,
    ocrOk: false
  };

  /**
   * 显示顶部提示
   */
  function showNotice(message) {
    const notice = document.getElementById('fdNotice');
    if (!message) {
      notice.hidden = true;
      notice.textContent = '';
      return;
    }
    notice.hidden = false;
    notice.textContent = message;
  }

  /**
   * 请求 JSON 接口
   */
  /**
   * 按当前页面目录拼接接口地址，兼容网站根目录和子目录部署
   */
  function apiUrl(path) {
    const folder = window.location.pathname.replace(/[^/]*$/, '');
    return folder + path.replace(/^\//, '');
  }

  async function request(url, options) {
    const response = await fetch(apiUrl(url), options);
    return response.json();
  }

  /**
   * 检查服务状态
   */
  async function loadHealth() {
    try {
      const result = await request('/api/health');
      state.dbOk = Boolean(result.db);
      state.ocrOk = Boolean(result.ocr);
      if (!result.db) {
        showNotice(result.message || '数据库暂时连不上，进度可能无法保存');
      } else if (!result.ocr) {
        showNotice('还没有配置手写识别密钥，默写汉字时请家长判断对错');
      } else {
        showNotice('');
      }
    } catch (error) {
      state.dbOk = false;
      showNotice('服务暂时连不上，可以先练习，但进度可能无法保存');
      window.console.log(error);
    }
  }

  /**
   * 按名字进入
   */
  async function enterStudent(name) {
    state.name = String(name || '').trim();
    if (!state.name) {
      throw new Error('请先填写名字');
    }
    try {
      const result = await request('/api/student', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: state.name })
      });
      if (result.ok) {
        state.progress = result.data.progress || [];
        state.wrong = result.data.wrong || [];
      } else {
        showNotice('数据库暂时连不上，进度可能无法保存');
      }
    } catch (error) {
      showNotice('进度暂时没保存');
      window.console.log(error);
    }
    document.getElementById('fdStudentLabel').textContent = '当前学生：' + state.name;
  }

  /**
   * 保存一次练习
   */
  async function savePractice(payload) {
    if (!state.name) {
      return;
    }
    try {
      const result = await request('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.assign({ name: state.name }, payload))
      });
      if (result.ok) {
        state.progress = result.data.progress || [];
        state.wrong = result.data.wrong || [];
      } else {
        showNotice('进度暂时没保存');
      }
    } catch (error) {
      showNotice('进度暂时没保存');
      window.console.log(error);
    }
  }

  /**
   * 读取识别设置，不返回完整密钥
   */
  async function loadOcrConfig() {
    return request('/api/ocr-config');
  }

  /**
   * 保存识别设置到服务器
   */
  async function saveOcrConfig(payload) {
    return request('/api/ocr-config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  }

  /**
   * 提交手写图片识别
   */
  async function recognizeImage(targetChar, image) {
    try {
      return await request('/api/ocr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetChar: targetChar,
          image: image
        })
      });
    } catch (error) {
      window.console.log(error);
      return {
        ok: false,
        fallback: true,
        message: '识别失败，请家长判断对错'
      };
    }
  }

  /**
   * 读取闯关楼层汇总
   */
  async function loadChallenge() {
    if (!state.name) {
      return root.FD_CHALLENGE_UTILS.summarize([]);
    }
    try {
      const result = await request('/api/challenge?name=' + encodeURIComponent(state.name));
      if (result.ok) {
        return result.data;
      }
    } catch (error) {
      window.console.log(error);
    }
    return root.FD_CHALLENGE_UTILS.summarize([]);
  }

  /**
   * 保存一次闯关结算
   */
  async function saveChallenge(payload) {
    if (!state.name) {
      return null;
    }
    try {
      const result = await request('/api/challenge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.assign({ name: state.name }, payload))
      });
      if (!result.ok) {
        showNotice(result.message || '闯关成绩暂时没保存');
        return null;
      }
      return result;
    } catch (error) {
      showNotice('闯关成绩暂时没保存');
      window.console.log(error);
      return null;
    }
  }

  /**
   * 读取练习分组汇总
   */
  async function loadPracticeGroups() {
    if (!state.name) {
      return root.FD_PRACTICE_UTILS.summarize([]);
    }
    try {
      const result = await request('/api/practice-group?name=' + encodeURIComponent(state.name));
      if (result.ok) {
        return result.data;
      }
    } catch (error) {
      window.console.log(error);
    }
    return root.FD_PRACTICE_UTILS.summarize([]);
  }

  /**
   * 保存一次练习分组完成记录
   */
  async function savePracticeGroup(payload) {
    if (!state.name) {
      return null;
    }
    try {
      const result = await request('/api/practice-group', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.assign({ name: state.name }, payload))
      });
      if (!result.ok) {
        showNotice(result.message || '练习成绩暂时没保存');
        return null;
      }
      return result;
    } catch (error) {
      showNotice('练习成绩暂时没保存');
      window.console.log(error);
      return null;
    }
  }

  root.FD_STORE = {
    state: state,
    showNotice: showNotice,
    loadHealth: loadHealth,
    enterStudent: enterStudent,
    savePractice: savePractice,
    loadOcrConfig: loadOcrConfig,
    saveOcrConfig: saveOcrConfig,
    recognizeImage: recognizeImage,
    loadChallenge: loadChallenge,
    saveChallenge: saveChallenge,
    loadPracticeGroups: loadPracticeGroups,
    savePracticeGroup: savePracticeGroup
  };
})(window);
