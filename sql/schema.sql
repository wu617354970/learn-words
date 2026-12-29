-- 一年级识字程序数据库
CREATE DATABASE IF NOT EXISTS learn_words DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE learn_words;

CREATE TABLE IF NOT EXISTS fd_student (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(32) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_fd_student_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS fd_progress (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  student_id INT UNSIGNED NOT NULL,
  char_text CHAR(1) NOT NULL,
  read_count INT UNSIGNED NOT NULL DEFAULT 0,
  dictation_right INT UNSIGNED NOT NULL DEFAULT 0,
  dictation_wrong INT UNSIGNED NOT NULL DEFAULT 0,
  mastered TINYINT(1) NOT NULL DEFAULT 0,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_fd_progress_student_char (student_id, char_text),
  KEY idx_fd_progress_student (student_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS fd_wrong (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  student_id INT UNSIGNED NOT NULL,
  char_text CHAR(1) NOT NULL,
  pinyin VARCHAR(16) NOT NULL,
  wrong_type VARCHAR(16) NOT NULL,
  wrong_count INT UNSIGNED NOT NULL DEFAULT 1,
  right_streak INT UNSIGNED NOT NULL DEFAULT 0,
  mastered TINYINT(1) NOT NULL DEFAULT 0,
  last_wrong_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_fd_wrong_student_char (student_id, char_text),
  KEY idx_fd_wrong_student (student_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS fd_challenge (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  student_id INT UNSIGNED NOT NULL,
  mode VARCHAR(16) NOT NULL,
  level_no INT UNSIGNED NOT NULL,
  difficulty VARCHAR(16) NOT NULL,
  elapsed_seconds INT UNSIGNED NOT NULL,
  correct_count INT UNSIGNED NOT NULL,
  accuracy DECIMAL(5,4) NOT NULL,
  passed TINYINT(1) NOT NULL DEFAULT 0,
  timed_out TINYINT(1) NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_fd_challenge_student (student_id, mode, level_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS fd_practice_group (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  student_id INT UNSIGNED NOT NULL,
  module VARCHAR(16) NOT NULL,
  group_no INT UNSIGNED NOT NULL,
  correct_count INT UNSIGNED NOT NULL,
  total INT UNSIGNED NOT NULL,
  accuracy DECIMAL(5,4) NOT NULL,
  stars TINYINT UNSIGNED NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_fd_practice_group_student (student_id, module, group_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
