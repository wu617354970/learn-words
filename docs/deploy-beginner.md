# 识字程序怎么部署

这份说明给第一次自己部署的人看。照着做，就能把本机 `h:\Cursor\learn-words` 里的程序更新到外网服务器。

博客网站继续留在网站根目录。识字程序挂在子路径里，两边互不影响。

## 你要知道的几个地址

| 名称 | 值 |
| --- | --- |
| 服务器 | `59.110.44.7` |
| 识字网页 | `http://59.110.44.7/learn-words/` |
| 健康检查 | `http://59.110.44.7/learn-words/api/health` |
| 博客首页 | `http://59.110.44.7/` |
| 服务器上的程序目录 | `/alidata/www/learn-words` |
| 识字服务端口 | 只在服务器本机监听 `3780`，外网走 80 端口的 `/learn-words/` |

登录账号和密码写在本机 Obsidian，不写在这份文档里：

- `F:\obsidian-vaults\60-工具箱\服务器\服务器-59.110.44.7-硬件环境信息.md`
- `F:\obsidian-vaults\60-工具箱\账号清单.md`

需要两段密码：

- SSH 登录密码：用来连上服务器
- 这台服务器上 MySQL 的 root 密码：只有服务器上还没有 `server/config.js` 时才会用到

## 这次实际是怎么做的

没有手动登录服务器逐个传文件。在本机项目目录运行了 `scripts/remote-deploy.js`。

这个脚本替你做完这些事：

1. 在本机把项目打成压缩包
2. 压缩包里去掉 `node_modules`、本机的 `server/config.js` 和 `yarn.lock`
3. 通过 SSH 上传到服务器的 `/tmp`
4. 解压到 `/alidata/www/learn-words`
5. 如果服务器上已经有 `server/config.js`，保留它，不用本机配置覆盖
6. 在服务器上执行 `yarn install --production`
7. 执行 `node scripts/init-db.js`，把缺的表和字段补上
8. 重启识字服务 `learn-words`
9. 检查 Nginx 配置并重新加载
10. 分别访问本机 `3780` 和对外的 `/learn-words/`，确认接口能通

服务器上原来的识别密钥因此还在。博客首页也还在。

## 自己部署一次

在 PowerShell 里执行。先进入项目目录：

```powershell
cd h:\Cursor\learn-words
```

先跑测试。看到 `fail 0` 再继续：

```powershell
yarn test
```

把下面两处占位改成 Obsidian 里的真实密码，再整段粘贴执行。密码只留在当前这个 PowerShell 窗口里，不要写进文件，也不要发给别人。

```powershell
$env:LEARN_WORDS_HOST = '59.110.44.7'
$env:LEARN_WORDS_USER = 'root'
$env:LEARN_WORDS_SSH_PASSWORD = '这里换成 Obsidian 里的 SSH 密码'
$env:LEARN_WORDS_MYSQL_PASSWORD = '这里换成 Obsidian 里这台服务器的 MySQL 密码'
node scripts/remote-deploy.js
```

正常结束时，窗口里会先后出现这些内容：

- `success Saved lockfile` 或 `Done in ...`
- `数据库已就绪：learn_words，表数量 5`
- 两行 `{"ok":true,"db":true,"ocr":true}`
- 识字页面的 `HTTP/1.1 200 OK`
- 博客首页的 `HTTP/1.1 200 OK`，并且能看到 `Z-BlogPHP`

出现 `tar: Ignoring unknown extended header keyword 'SCHILY.fflags'` 可以忽略，文件已经解压成功。

## 部署后自己检查

用浏览器打开这三个地址：

1. `http://59.110.44.7/learn-words/`
   能看到「一年级识字」，输入一个测试名字后能进首页。
2. 点「默写」
   能看到 12 组。第 1 组是「天 到 水 · 25 字」，第 12 组是「羊 到 音 · 5 字」。
3. `http://59.110.44.7/`
   博客首页仍能打开。

健康检查地址应返回：

```json
{"ok":true,"db":true,"ocr":true}
```

`ocr` 为 `true` 表示服务器上已经保存了手写识别密钥。如果是 `false`，默写时会请家长判断对错，程序本身仍能用。

页面如果还是旧样子，按 `Ctrl + F5` 强制刷新。

## 脚本报错时看这里

- `缺少部署所需的环境变量`
  三个环境变量没有都填上。重新粘贴上面那一段，确认密码两边的引号还在。
- SSH 连接失败或一直卡住
  核对 Obsidian 里的 SSH 密码，并确认本机能访问 `59.110.44.7` 的 22 端口。
- `数据库已就绪` 没有出现，后面是 MySQL 报错
  核对的是服务器 MySQL 密码。服务器上如果已经有 `server/config.js`，这次升级不会改它；这时以服务器上那份配置为准。
- 识字页面打不开，博客还能开
  只重启识字服务。用 SSH 登录后执行：

```bash
systemctl restart learn-words
systemctl status learn-words
```

服务日志：

```bash
journalctl -u learn-words -n 50 --no-pager
```

## 这次不要做的事

- 不要把本机 `server/config.js` 上传到服务器
- 不要改博客目录 `/alidata/www/default/`
- 不要手改 `/etc/nginx/conf.d/zblog.conf`，除非脚本明确提示 Nginx 配置没有引入识字站点
- 不要在聊天、截图或可提交的文档里写下密码

服务器上的 Node 目前装在：

`/root/.nvm/versions/node/v24.15.0/bin/node`

如果以后在服务器上升级了 Node，先改 `scripts/remote-deploy.js` 里的 `nodeBin` 和 `yarnBin`，再重新部署。
