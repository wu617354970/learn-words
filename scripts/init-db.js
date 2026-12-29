/**
 * @file init-db.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 按 server/config.js 创建 learn_words 库和表，并做一次读写自检
 * @updateTime 2026-12-28
 */

const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

const config = require('../server/config.js');

/**
 * 拆分并执行建库建表语句
 */
async function runSchema(connection) {
  const sqlPath = path.join(__dirname, '..', 'sql', 'schema.sql');
  const sqlText = fs.readFileSync(sqlPath, 'utf8');
  const statements = sqlText
    .split(';')
    .map(function (item) {
      return item
        .split('\n')
        .filter(function (line) {
          return line.trim().indexOf('--') !== 0;
        })
        .join('\n')
        .trim();
    })
    .filter(Boolean);

  for (let i = 0; i < statements.length; i += 1) {
    await connection.query(statements[i]);
  }
}

/**
 * 给已有错题表补上连续正确次数
 */
async function ensureWrongColumns(connection) {
  const [rows] = await connection.query(
    `SELECT COLUMN_NAME
     FROM information_schema.COLUMNS
     WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'fd_wrong' AND COLUMN_NAME = 'right_streak'`,
    [config.mysql.database]
  );
  if (!rows.length) {
    await connection.query(
      'ALTER TABLE fd_wrong ADD COLUMN right_streak INT UNSIGNED NOT NULL DEFAULT 0 AFTER wrong_count'
    );
  }
}

/**
 * 写入一条临时学生并读回，确认表可用
 */
async function selfCheck(connection) {
  const name = '__init_check__';
  await connection.query('DELETE FROM fd_student WHERE name = ?', [name]);
  await connection.query('INSERT INTO fd_student (name) VALUES (?)', [name]);
  const [rows] = await connection.query('SELECT id, name FROM fd_student WHERE name = ?', [name]);
  await connection.query('DELETE FROM fd_student WHERE name = ?', [name]);
  if (!rows.length || rows[0].name !== name) {
    throw new Error('建库后读写自检失败');
  }
}

async function main() {
  const mysqlConfig = config.mysql;
  const bootstrap = await mysql.createConnection({
    host: mysqlConfig.host,
    port: mysqlConfig.port,
    user: mysqlConfig.user,
    password: mysqlConfig.password,
    charset: 'utf8mb4',
    allowPublicKeyRetrieval: true,
    multipleStatements: false
  });

  try {
    await runSchema(bootstrap);
    await bootstrap.query('USE `' + mysqlConfig.database + '`');
    await ensureWrongColumns(bootstrap);
  } finally {
    await bootstrap.end();
  }

  const connection = await mysql.createConnection({
    host: mysqlConfig.host,
    port: mysqlConfig.port,
    user: mysqlConfig.user,
    password: mysqlConfig.password,
    database: mysqlConfig.database,
    charset: 'utf8mb4',
    allowPublicKeyRetrieval: true
  });

  try {
    const [tables] = await connection.query('SHOW TABLES');
    await selfCheck(connection);
    process.stdout.write(
      '数据库已就绪：' +
        mysqlConfig.database +
        '，表数量 ' +
        tables.length +
        '\n'
    );
  } finally {
    await connection.end();
  }
}

main().catch(function (error) {
  process.stderr.write(error.message + '\n');
  process.exit(1);
});
