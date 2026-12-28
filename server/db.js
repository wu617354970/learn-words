/**
 * @file db.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description MySQL 访问：学生、进度、错题
 * @updateTime 2026-12-28
 */

const mysql = require('mysql2/promise');

let pool = null;

/**
 * 创建连接池
 */
function createPool(mysqlConfig) {
  pool = mysql.createPool({
    host: mysqlConfig.host,
    port: mysqlConfig.port,
    user: mysqlConfig.user,
    password: mysqlConfig.password,
    database: mysqlConfig.database,
    waitForConnections: true,
    connectionLimit: 8,
    charset: 'utf8mb4',
    allowPublicKeyRetrieval: true
  });
  return pool;
}

/**
 * 检查数据库是否可用
 */
async function ping() {
  if (!pool) {
    throw new Error('数据库尚未初始化');
  }
  const connection = await pool.getConnection();
  try {
    await connection.query('SELECT 1');
    return true;
  } finally {
    connection.release();
  }
}

/**
 * 按名字读取或创建学生
 */
async function ensureStudent(name) {
  const trimmed = String(name || '').trim();
  if (!trimmed) {
    throw new Error('名字不能为空');
  }
  await pool.query('INSERT IGNORE INTO fd_student (name) VALUES (?)', [trimmed]);
  const [rows] = await pool.query('SELECT id, name, created_at FROM fd_student WHERE name = ?', [
    trimmed
  ]);
  return rows[0];
}

/**
 * 读取某个学生的进度和错题
 */
async function getStudentRecords(name) {
  const student = await ensureStudent(name);
  const [progress] = await pool.query(
    'SELECT char_text, read_count, dictation_right, dictation_wrong, mastered FROM fd_progress WHERE student_id = ?',
    [student.id]
  );
  const [wrong] = await pool.query(
    'SELECT char_text, pinyin, wrong_type, wrong_count, mastered, last_wrong_at FROM fd_wrong WHERE student_id = ? ORDER BY last_wrong_at DESC',
    [student.id]
  );
  return {
    student: student,
    progress: progress,
    wrong: wrong
  };
}

/**
 * 保存一次练习结果
 */
async function savePractice(payload) {
  const student = await ensureStudent(payload.name);
  const charText = payload.char;
  const pinyin = payload.pinyin || '';
  const action = payload.action;
  const pinyinCorrect = Boolean(payload.pinyinCorrect);
  const charCorrect = Boolean(payload.charCorrect);
  const allCorrect = pinyinCorrect && charCorrect;

  await pool.query(
    `INSERT INTO fd_progress (student_id, char_text, read_count, dictation_right, dictation_wrong, mastered)
     VALUES (?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       read_count = read_count + VALUES(read_count),
       dictation_right = dictation_right + VALUES(dictation_right),
       dictation_wrong = dictation_wrong + VALUES(dictation_wrong),
       mastered = IF(VALUES(mastered) = 1, 1, mastered)`,
    [
      student.id,
      charText,
      action === 'read' || action === 'review' ? 1 : 0,
      action !== 'read' && allCorrect ? 1 : 0,
      action !== 'read' && !allCorrect ? 1 : 0,
      action !== 'read' && allCorrect ? 1 : 0
    ]
  );

  if (action !== 'read' && !allCorrect) {
    let wrongType = 'both';
    if (!pinyinCorrect && charCorrect) {
      wrongType = 'pinyin';
    } else if (pinyinCorrect && !charCorrect) {
      wrongType = 'char';
    }
    await pool.query(
      `INSERT INTO fd_wrong (student_id, char_text, pinyin, wrong_type, wrong_count, mastered, last_wrong_at)
       VALUES (?, ?, ?, ?, 1, 0, NOW())
       ON DUPLICATE KEY UPDATE
         wrong_count = wrong_count + 1,
         wrong_type = VALUES(wrong_type),
         mastered = 0,
         last_wrong_at = NOW(),
         pinyin = VALUES(pinyin)`,
      [student.id, charText, pinyin, wrongType]
    );
  }

  if (action !== 'read' && allCorrect) {
    await pool.query(
      'UPDATE fd_wrong SET mastered = 1 WHERE student_id = ? AND char_text = ? AND wrong_count > 0',
      [student.id, charText]
    );
  }

  return getStudentRecords(payload.name);
}

module.exports = {
  createPool: createPool,
  ping: ping,
  ensureStudent: ensureStudent,
  getStudentRecords: getStudentRecords,
  savePractice: savePractice
};
