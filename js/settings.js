/**
 * @file settings.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 在页面上填写腾讯云手写识别密钥
 * @updateTime 2026-12-28
 */

(function (root) {
  /**
   * 显示当前是否已经配置
   */
  function renderStatus(data) {
    const status = document.getElementById('fdSettingsStatus');
    if (data && data.configured) {
      status.textContent = '已经配置识别。SecretId：' + (data.secretIdHint || '已保存');
      return;
    }
    status.textContent = '还没有配置识别密钥，默写时请家长判断对错。';
  }

  /**
   * 读取服务器上的识别设置
   */
  async function load() {
    document.getElementById('fdSettingsResult').textContent = '';
    document.getElementById('fdSettingsSecretKey').value = '';
    try {
      const result = await root.FD_STORE.loadOcrConfig();
      renderStatus(result);
      document.getElementById('fdSettingsRegion').value = result.region || 'ap-guangzhou';
      if (result.secretIdHint) {
        document.getElementById('fdSettingsSecretId').placeholder = result.secretIdHint;
      }
    } catch (error) {
      renderStatus({ configured: false });
      window.console.log(error);
    }
  }

  /**
   * 保存识别设置
   */
  async function save() {
    const resultBox = document.getElementById('fdSettingsResult');
    const payload = {
      secretId: document.getElementById('fdSettingsSecretId').value,
      secretKey: document.getElementById('fdSettingsSecretKey').value,
      region: document.getElementById('fdSettingsRegion').value
    };
    try {
      const result = await root.FD_STORE.saveOcrConfig(payload);
      if (!result.ok) {
        resultBox.textContent = result.message || '保存失败';
        resultBox.className = 'fd-result fd-result--bad';
        return;
      }
      document.getElementById('fdSettingsSecretId').value = '';
      document.getElementById('fdSettingsSecretKey').value = '';
      renderStatus(result);
      resultBox.textContent = '识别设置已保存';
      resultBox.className = 'fd-result fd-result--ok';
      await root.FD_STORE.loadHealth();
    } catch (error) {
      resultBox.textContent = '保存失败，请稍后再试';
      resultBox.className = 'fd-result fd-result--bad';
      window.console.log(error);
    }
  }

  function bind() {
    document.getElementById('fdSettingsSave').addEventListener('click', function () {
      save();
    });
  }

  root.FD_SETTINGS = {
    load: load,
    bind: bind
  };
})(window);
