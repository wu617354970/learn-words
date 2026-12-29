/**
 * @file index.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 静态页面服务和识字程序接口
 * @updateTime 2026-12-29
 */

const fs = require('fs');
const path = require('path');
const http = require('http');
const db = require('./db');
const ocr = require('./ocr');
const grade = require('./grade');
const challengeUtils = require('../js/challenge-utils');
const practiceUtils = require('../js/practice-utils');

const rootDir = path.join(__dirname, '..');
const configPath = path.join(__dirname, 'config.js');
const config = fs.existsSync(configPath)
  ? require('./config')
  : require('./config.example');

db.createPool(config.mysql);

const mimeMap = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

/**
 * 读取请求体
 */
function readBody(req) {
  return new Promise(function (resolve, reject) {
    const chunks = [];
    req.on('data', function (chunk) {
      chunks.push(chunk);
    });
    req.on('end', function () {
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (error) {
        reject(error);
      }
    });
    req.on('error', reject);
  });
}

/**
 * 返回 JSON
 */
function sendJson(res, statusCode, data) {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

/**
 * 只允许页面、样式、脚本和笔顺数据对外访问
 */
function isPublicPath(urlPath) {
  if (urlPath === '/index.html') {
    return true;
  }
  if (urlPath.indexOf('/css/') === 0 || urlPath.indexOf('/js/') === 0) {
    return true;
  }
  if (urlPath.indexOf('/node_modules/hanzi-writer/') === 0) {
    return true;
  }
  if (urlPath.indexOf('/node_modules/hanzi-writer-data/') === 0) {
    return true;
  }
  return false;
}

/**
 * 提供静态文件
 */
function sendStatic(req, res) {
  let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  if (urlPath === '/') {
    urlPath = '/index.html';
  }
  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(rootDir, safePath);
  if (!filePath.toLowerCase().startsWith(rootDir.toLowerCase()) || !isPublicPath(urlPath)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  fs.readFile(filePath, function (error, content) {
    if (error) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('未找到文件');
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': mimeMap[ext] || 'application/octet-stream' });
    res.end(content);
  });
}

/**
 * 转义配置字符串
 */
function escapeConfigText(value) {
  return String(value || '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'");
}

/**
 * 把当前配置写回服务器文件
 */
function saveConfigFile() {
  const text = [
    'module.exports = {',
    '  port: ' + Number(config.port || 3780) + ',',
    '  mysql: {',
    "    host: '" + escapeConfigText(config.mysql.host) + "',",
    '    port: ' + Number(config.mysql.port || 3306) + ',',
    "    user: '" + escapeConfigText(config.mysql.user) + "',",
    "    password: '" + escapeConfigText(config.mysql.password) + "',",
    "    database: '" + escapeConfigText(config.mysql.database) + "'",
    '  },',
    '  tencent: {',
    "    secretId: '" + escapeConfigText(config.tencent.secretId) + "',",
    "    secretKey: '" + escapeConfigText(config.tencent.secretKey) + "',",
    "    region: '" + escapeConfigText(config.tencent.region || 'ap-guangzhou') + "'",
    '  }',
    '};',
    ''
  ].join('\n');
  fs.writeFileSync(configPath, text, { encoding: 'utf8', mode: 0o600 });
}

/**
 * 只返回是否已配置，不回传完整密钥
 */
function getOcrConfigView() {
  const secretId = String((config.tencent && config.tencent.secretId) || '');
  return {
    ok: true,
    configured: ocr.hasTencentConfig(config.tencent),
    secretIdHint: secretId ? secretId.slice(0, 4) + '****' : '',
    region: (config.tencent && config.tencent.region) || 'ap-guangzhou'
  };
}

/**
 * 处理接口
 */
async function handleApi(req, res) {
  const url = new URL(req.url, 'http://127.0.0.1');

  if (req.method === 'GET' && url.pathname === '/api/health') {
    try {
      await db.ping();
      sendJson(res, 200, {
        ok: true,
        db: true,
        ocr: ocr.hasTencentConfig(config.tencent)
      });
    } catch (error) {
      sendJson(res, 200, {
        ok: true,
        db: false,
        ocr: ocr.hasTencentConfig(config.tencent),
        message: '数据库暂时连不上，进度可能无法保存'
      });
    }
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/student') {
    try {
      const body = await readBody(req);
      const records = await db.getStudentRecords(body.name);
      sendJson(res, 200, { ok: true, data: records });
    } catch (error) {
      sendJson(res, 500, { ok: false, message: '数据库暂时连不上，进度可能无法保存' });
    }
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/progress') {
    try {
      const records = await db.getStudentRecords(url.searchParams.get('name'));
      sendJson(res, 200, { ok: true, data: records });
    } catch (error) {
      sendJson(res, 500, { ok: false, message: error.message || '读取进度失败' });
    }
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/progress') {
    try {
      const body = await readBody(req);
      const records = await db.savePractice(body);
      sendJson(res, 200, { ok: true, data: records });
    } catch (error) {
      sendJson(res, 500, { ok: false, message: error.message || '保存进度失败' });
    }
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/ocr-config') {
    sendJson(res, 200, getOcrConfigView());
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/ocr-config') {
    try {
      const body = await readBody(req);
      const secretId = String(body.secretId || '').trim();
      const secretKey = String(body.secretKey || '').trim();
      const region = String(body.region || 'ap-guangzhou').trim() || 'ap-guangzhou';
      if (!secretId) {
        sendJson(res, 400, { ok: false, message: '请填写 SecretId' });
        return;
      }
      if (!secretKey && !config.tencent.secretKey) {
        sendJson(res, 400, { ok: false, message: '请填写 SecretKey' });
        return;
      }
      config.tencent.secretId = secretId;
      if (secretKey) {
        config.tencent.secretKey = secretKey;
      }
      config.tencent.region = region;
      saveConfigFile();
      sendJson(res, 200, getOcrConfigView());
    } catch (error) {
      sendJson(res, 500, { ok: false, message: '识别设置保存失败' });
    }
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/challenge') {
    try {
      const records = await db.listChallengeRecords(url.searchParams.get('name'));
      sendJson(res, 200, { ok: true, data: challengeUtils.summarize(records) });
    } catch (error) {
      sendJson(res, 500, { ok: false, message: error.message || '读取闯关记录失败' });
    }
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/challenge') {
    try {
      const body = await readBody(req);
      const mode = body.mode;
      const levelNo = Number(body.levelNo);
      const difficulty = body.difficulty;
      const correctCount = Number(body.correctCount);
      const elapsedSeconds = Number(body.elapsedSeconds);
      if (!challengeUtils.getTimeLimit(mode, difficulty)) {
        sendJson(res, 400, { ok: false, message: '闯关参数不正确' });
        return;
      }
      if (levelNo < 1 || levelNo > 14 || correctCount < 0 || correctCount > 20) {
        sendJson(res, 400, { ok: false, message: '闯关参数不正确' });
        return;
      }
      const existing = await db.listChallengeRecords(body.name);
      const summary = challengeUtils.summarize(existing);
      if (!challengeUtils.isUnlocked(summary[mode].passedMax, levelNo)) {
        sendJson(res, 400, { ok: false, message: '这一关还没解锁' });
        return;
      }
      const settled = challengeUtils.settle({
        correctCount: correctCount,
        total: 20,
        timedOut: Boolean(body.timedOut),
        abandoned: Boolean(body.abandoned)
      });
      const records = await db.saveChallenge({
        name: body.name,
        mode: mode,
        levelNo: levelNo,
        difficulty: difficulty,
        elapsedSeconds: Math.max(0, elapsedSeconds || 0),
        correctCount: settled.correctCount,
        accuracy: settled.accuracy,
        passed: settled.passed,
        timedOut: settled.timedOut
      });
      sendJson(res, 200, {
        ok: true,
        data: challengeUtils.summarize(records),
        result: settled
      });
    } catch (error) {
      sendJson(res, 500, { ok: false, message: error.message || '保存闯关记录失败' });
    }
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/practice-group') {
    try {
      const records = await db.listPracticeRecords(url.searchParams.get('name'));
      sendJson(res, 200, { ok: true, data: practiceUtils.summarize(records) });
    } catch (error) {
      sendJson(res, 500, { ok: false, message: error.message || '读取练习记录失败' });
    }
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/practice-group') {
    try {
      const body = await readBody(req);
      const moduleName = body.module;
      const groupNo = Number(body.groupNo);
      const correctCount = Number(body.correctCount);
      const total = Number(body.total);
      if (!practiceUtils.isModule(moduleName) || groupNo < 1 || total < 1 || total > 25) {
        sendJson(res, 400, { ok: false, message: '练习参数不正确' });
        return;
      }
      if (correctCount < 0 || correctCount > total) {
        sendJson(res, 400, { ok: false, message: '练习参数不正确' });
        return;
      }
      const accuracy = correctCount / total;
      const records = await db.savePracticeGroup({
        name: body.name,
        module: moduleName,
        groupNo: groupNo,
        correctCount: correctCount,
        total: total,
        accuracy: accuracy,
        stars: practiceUtils.starsOf(accuracy)
      });
      sendJson(res, 200, { ok: true, data: practiceUtils.summarize(records) });
    } catch (error) {
      sendJson(res, 500, { ok: false, message: error.message || '保存练习记录失败' });
    }
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/ocr') {
    try {
      const body = await readBody(req);
      const recognized = await ocr.recognizeHandwriting(config.tencent, body.image);
      if (!recognized.ok) {
        sendJson(res, 200, recognized);
        return;
      }
      sendJson(res, 200, {
        ok: true,
        fallback: false,
        text: recognized.text,
        matched: grade.isRecognizedMatch(body.targetChar, recognized.text)
      });
    } catch (error) {
      const message = error.message || '识别失败';
      const runOut = /ResourcePackageRunOut|resource package/i.test(message);
      sendJson(res, 200, {
        ok: false,
        fallback: true,
        message: runOut ? '本月免费识别次数已用完，请家长判断对错' : message
      });
    }
    return;
  }

  sendJson(res, 404, { ok: false, message: '接口不存在' });
}

const server = http.createServer(function (req, res) {
  if ((req.url || '').indexOf('/api/') === 0) {
    handleApi(req, res).catch(function (error) {
      sendJson(res, 500, { ok: false, message: error.message || '服务器出错' });
    });
    return;
  }
  sendStatic(req, res);
});

server.listen(config.port, '127.0.0.1', function () {
  process.stdout.write('learn-words server http://127.0.0.1:' + config.port + '\n');
});
