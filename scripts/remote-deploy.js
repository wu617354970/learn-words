/**
 * @file remote-deploy.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 把识字程序部署到外网服务器，不覆盖已有博客站点
 * @updateTime 2026-12-28
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { Client } = require('ssh2');

const host = process.env.LEARN_WORDS_HOST;
const username = process.env.LEARN_WORDS_USER || 'root';
const password = process.env.LEARN_WORDS_SSH_PASSWORD;
const mysqlPassword = process.env.LEARN_WORDS_MYSQL_PASSWORD;
const remoteDir = '/alidata/www/learn-words';
const nodeBin = '/root/.nvm/versions/node/v24.15.0/bin/node';
const yarnBin = '/root/.nvm/versions/node/v24.15.0/bin/yarn';

if (!host || !password || !mysqlPassword) {
  process.stderr.write('缺少部署所需的环境变量\n');
  process.exit(1);
}

/**
 * 打包项目，排除依赖和本地密钥
 */
function createArchive() {
  const archive = path.join(os.tmpdir(), 'learn-words-deploy.tar.gz');
  execFileSync(
    'tar',
    [
      '-czf',
      archive,
      '--exclude=node_modules',
      '--exclude=server/config.js',
      '--exclude=yarn.lock',
      '-C',
      path.join(__dirname, '..'),
      '.'
    ],
    { stdio: 'inherit' }
  );
  return archive;
}

function connect() {
  return new Promise(function (resolve, reject) {
    const client = new Client();
    client
      .on('ready', function () {
        resolve(client);
      })
      .on('error', reject)
      .connect({
        host: host,
        port: 22,
        username: username,
        password: password,
        readyTimeout: 20000
      });
  });
}

function exec(client, command) {
  return new Promise(function (resolve, reject) {
    client.exec(command, function (error, stream) {
      if (error) {
        reject(error);
        return;
      }
      let stdout = '';
      let stderr = '';
      stream.on('data', function (chunk) {
        stdout += chunk.toString();
      });
      stream.stderr.on('data', function (chunk) {
        stderr += chunk.toString();
      });
      stream.on('close', function (code) {
        if (code !== 0) {
          reject(new Error(stderr || stdout || '远程命令失败'));
          return;
        }
        resolve(stdout + stderr);
      });
    });
  });
}

function upload(client, localPath, remotePath) {
  return new Promise(function (resolve, reject) {
    client.sftp(function (error, sftp) {
      if (error) {
        reject(error);
        return;
      }
      sftp.fastPut(localPath, remotePath, function (putError) {
        if (putError) {
          reject(putError);
          return;
        }
        resolve();
      });
    });
  });
}

/**
 * 生成服务器上的配置文件内容
 */
function buildRemoteConfig() {
  return [
    'module.exports = {',
    '  port: 3780,',
    '  mysql: {',
    "    host: '127.0.0.1',",
    '    port: 3306,',
    "    user: 'root',",
    "    password: '" + mysqlPassword.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "',",
    "    database: 'learn_words'",
    '  },',
    "  tencent: { secretId: '', secretKey: '', region: 'ap-guangzhou' }",
    '};',
    ''
  ].join('\n');
}

async function main() {
  const archive = createArchive();
  const configFile = path.join(os.tmpdir(), 'learn-words-config.js');
  fs.writeFileSync(configFile, buildRemoteConfig(), 'utf8');
  const client = await connect();
  try {
    await exec(client, 'mkdir -p ' + remoteDir + ' /tmp');
    await upload(client, archive, '/tmp/learn-words-deploy.tar.gz');
    await upload(client, configFile, '/tmp/learn-words-config.js');
    const remoteScript = [
      'set -e',
      'export PATH=/root/.nvm/versions/node/v24.15.0/bin:$PATH',
      'mkdir -p ' + remoteDir,
      'tar -xzf /tmp/learn-words-deploy.tar.gz -C ' + remoteDir,
      'if [ -f ' + remoteDir + '/server/config.js ]; then',
      '  rm -f /tmp/learn-words-config.js',
      'else',
      '  mv /tmp/learn-words-config.js ' + remoteDir + '/server/config.js',
      'fi',
      'chmod 600 ' + remoteDir + '/server/config.js',
      'cd ' + remoteDir,
      'rm -f yarn.lock',
      yarnBin + ' install --production --registry https://registry.npmmirror.com',
      nodeBin + ' scripts/init-db.js',
      'cat > /etc/systemd/system/learn-words.service <<\'EOF\'',
      '[Unit]',
      'Description=learn words',
      'After=network.target mysqld.service',
      '[Service]',
      'WorkingDirectory=' + remoteDir,
      'ExecStart=' + nodeBin + ' server/index.js',
      'Restart=always',
      'RestartSec=3',
      '[Install]',
      'WantedBy=multi-user.target',
      'EOF',
      'cat > /etc/nginx/conf.d/learn-words.locations <<\'EOF\'',
      '# 一年级识字：挂在 80 端口，路径前缀 /learn-words/',
      '# ^~ 保证优先于博客里 js/css 正则',
      'location = /learn-words {',
      '    return 301 /learn-words/;',
      '}',
      'location ^~ /learn-words/ {',
      '    proxy_pass http://127.0.0.1:3780/;',
      '    proxy_set_header Host $host;',
      '    proxy_set_header X-Real-IP $remote_addr;',
      '    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;',
      '    client_max_body_size 8m;',
      '}',
      'EOF',
      'if ! grep -q "learn-words.locations" /etc/nginx/conf.d/zblog.conf; then',
      '  cp /etc/nginx/conf.d/zblog.conf /etc/nginx/conf.d/zblog.conf.bak-learn-words',
      '  sed -i "/course-mgmt.locations/a\\    include /etc/nginx/conf.d/learn-words.locations;" /etc/nginx/conf.d/zblog.conf',
      'fi',
      'nginx -t',
      'systemctl daemon-reload',
      'systemctl enable learn-words',
      'systemctl restart learn-words',
      'nginx -s reload',
      'sleep 1',
      'curl -fsS http://127.0.0.1:3780/api/health',
      'echo',
      'curl -fsS http://127.0.0.1/learn-words/api/health',
      'echo',
      'curl -fsSI http://127.0.0.1/learn-words/ | head -n 8',
      'curl -fsSI http://127.0.0.1/ | head -n 8'
    ].join('\n');
    const output = await exec(client, remoteScript);
    process.stdout.write(output);
  } finally {
    client.end();
    if (fs.existsSync(archive)) {
      fs.unlinkSync(archive);
    }
    if (fs.existsSync(configFile)) {
      fs.unlinkSync(configFile);
    }
  }
}

main().catch(function (error) {
  process.stderr.write(error.message + '\n');
  process.exit(1);
});
