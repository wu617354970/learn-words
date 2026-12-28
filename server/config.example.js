/**
 * @file config.example.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 本地和服务器配置示例，复制为 config.js 后填写真实信息
 * @updateTime 2026-12-28
 */

module.exports = {
  port: 3780,
  mysql: {
    host: '127.0.0.1',
    port: 3306,
    user: 'root',
    password: '',
    database: 'learn_words'
  },
  tencent: {
    secretId: '',
    secretKey: '',
    region: 'ap-guangzhou'
  }
};
