# 部署说明

自己动手更新时，先看 [小白部署步骤](deploy-beginner.md)。

目标服务器：`59.110.44.7`  
现有条件：外网可访问，已有 Nginx、MySQL 和 Node.js。  
登录信息以本地 Obsidian 记录为准。博客站点继续放在网站根目录，识字程序挂在 `/learn-words/`。

## 本地数据库

1. 确认本机 MySQL 已启动
2. 复制 `server/config.example.js` 为 `server/config.js`，填写本机账号
3. 执行 `yarn init-db`
4. 看到 `数据库已就绪：learn_words，表数量 3` 即表示建库成功

## 服务器准备

- Node.js 与 yarn
- MySQL 数据库 `learn_words`
- Nginx 在现有 `zblog.conf` 中引入 `/learn-words/` 子路径

## 部署步骤

1. 把项目文件放到 `/alidata/www/learn-words`
2. 执行 `yarn install --production`
3. 在服务器上填写 `server/config.js`，不要上传本地配置
4. 执行 `node scripts/init-db.js`
5. 用 systemd 守护 `node server/index.js`，只监听本机 `3780`
6. Nginx 把 `/learn-words/` 反向代理到 `127.0.0.1:3780`

## Nginx 示例

这段配置写在 `/etc/nginx/conf.d/learn-words.locations`，并由 `zblog.conf` 引入。`^~` 用来避开博客里已有的 js/css 正则。

```nginx
location = /learn-words {
    return 301 /learn-words/;
}

location ^~ /learn-words/ {
    proxy_pass http://127.0.0.1:3780/;
    proxy_set_header Host $host;
    client_max_body_size 8m;
}
```

访问地址：`http://59.110.44.7/learn-words/`
