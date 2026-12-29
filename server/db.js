/**
 * @file db.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description MySQL 访问：学生、进度、错题进出、闯关和练习分组记录
 * @updateTime 2026-12-29
 */

const mysql = require('mysql2/promise');
const wrongUtils = require('../js/wrong-utils');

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
    'SELECT char_text, pinyin, wrong_type, wrong_count, right_streak, mastered, last_wrong_at FROM fd_wrong WHERE student_id = ? ORDER BY last_wrong_at DESC',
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

  if (action !== 'read') {
    const [wrongRows] = await pool.query(
      'SELECT wrong_count, right_streak, mastered FROM fd_wrong WHERE student_id = ? AND char_text = ?',
      [student.id, charText]
    );
    const next = wrongUtils.nextState(wrongRows[0] || null, allCorrect);
    if (!allCorrect) {
      let wrongType = 'both';
      if (!pinyinCorrect && charCorrect) {
        wrongType = 'pinyin';
      } else if (pinyinCorrect && !charCorrect) {
        wrongType = 'char';
      }
      await pool.query(
        `INSERT INTO fd_wrong
          (student_id, char_text, pinyin, wrong_type, wrong_count, right_streak, mastered, last_wrong_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
         ON DUPLICATE KEY UPDATE
           wrong_count = VALUES(wrong_count),
           right_streak = VALUES(right_streak),
           wrong_type = VALUES(wrong_type),
           mastered = VALUES(mastered),
           last_wrong_at = NOW(),
           pinyin = VALUES(pinyin)`,
        [
          student.id,
          charText,
          pinyin,
          wrongType,
          next.wrongCount,
          next.rightStreak,
          next.mastered ? 1 : 0
        ]
      );
    } else if (wrongRows.length) {
      await pool.query(
        `UPDATE fd_wrong
         SET wrong_count = ?, right_streak = ?, mastered = ?
         WHERE student_id = ? AND char_text = ?`,
        [next.wrongCount, next.rightStreak, next.mastered ? 1 : 0, student.id, charText]
      );
    }
  }

  return getStudentRecords(payload.name);
}

/**
 * 读取某个学生的全部闯关记录
 */
async function listChallengeRecords(name) {
  const student = await ensureStudent(name);
  const [rows] = await pool.query(
    'SELECT mode, level_no, difficulty, elapsed_seconds, correct_count, accuracy, passed, timed_out, created_at FROM fd_challenge WHERE student_id = ? ORDER BY id ASC',
    [student.id]
  );
  return rows;
}

/**
 * 写入一条闯关结算
 */
async function saveChallenge(record) {
  const student = await ensureStudent(record.name);
  await pool.query(
    `INSERT INTO fd_challenge
      (student_id, mode, level_no, difficulty, elapsed_seconds, correct_count, accuracy, passed, timed_out)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      student.id,
      record.mode,
      record.levelNo,
      record.difficulty,
      record.elapsedSeconds,
      record.correctCount,
      record.accuracy,
      record.passed ? 1 : 0,
      record.timedOut ? 1 : 0
    ]
  );
  return listChallengeRecords(record.name);
}

/**
 * 读取某个学生的练习分组记录
 */
async function listPracticeRecords(name) {
  const student = await ensureStudent(name);
  const [rows] = await pool.query(
    `SELECT module, group_no, correct_count, total, accuracy, stars, created_at
     FROM fd_practice_group WHERE student_id = ? ORDER BY id ASC`,
    [student.id]
  );
  return rows;
}

/**
 * 保存一次练习分组完成记录
 */
async function savePracticeGroup(record) {
  const student = await ensureStudent(record.name);
  await pool.query(
    `INSERT INTO fd_practice_group
      (student_id, module, group_no, correct_count, total, accuracy, stars)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      student.id,
      record.module,
      record.groupNo,
      record.correctCount,
      record.total,
      record.accuracy,
      record.stars
    ]
  );
  return listPracticeRecords(record.name);
}

module.exports = {
  createPool: createPool,
  ping: ping,
  ensureStudent: ensureStudent,
  getStudentRecords: getStudentRecords,
  savePractice: savePractice,
  listChallengeRecords: listChallengeRecords,
  saveChallenge: saveChallenge,
  listPracticeRecords: listPracticeRecords,
  savePracticeGroup: savePracticeGroup
};
