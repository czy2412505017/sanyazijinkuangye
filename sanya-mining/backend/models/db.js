const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '../../database/cunzheng.sqlite');
const db = new Database(DB_PATH);

// 初始化表结构
function initDB() {
  // 用户表
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      xueshengXuehao TEXT,
      role TEXT DEFAULT 'student',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 存证记录表（按实验报告字段）
  db.exec(`
    CREATE TABLE IF NOT EXISTS theses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      xueshengXuehao TEXT NOT NULL,
      author TEXT NOT NULL,
      shangchuanzhe TEXT NOT NULL,
      pici TEXT NOT NULL,
      mingcheng TEXT NOT NULL,
      dangqianBanbenId INTEGER,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 论文版本表
  db.exec(`
    CREATE TABLE IF NOT EXISTS versions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      taskId INTEGER NOT NULL,
      versionNumber INTEGER NOT NULL,
      filename TEXT,
      hash TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 任务表
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      status TEXT DEFAULT 'pending',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 跨境合规文本采集表（项目核心）
  db.exec(`
    CREATE TABLE IF NOT EXISTS compliance_texts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      source TEXT,
      title TEXT,
      content TEXT,
      country TEXT,
      category TEXT,
      crawlTime DATETIME DEFAULT CURRENT_TIMESTAMP,
      url TEXT
    )
  `);

  seedIfEmpty();
  console.log('✅ 数据库初始化完成:', DB_PATH);
}

// 仅在各表为空时写入示例数据（幂等：已有数据不会被覆盖，重启不会重复插入）
function seedIfEmpty() {
  const bcrypt = require('bcryptjs');

  if (db.prepare('SELECT COUNT(*) as c FROM users').get().c === 0) {
    db.prepare('INSERT INTO users (username, password, xueshengXuehao, role) VALUES (?, ?, ?, ?)')
      .run('demo', bcrypt.hashSync('123456', 10), '2024001', 'student');
  }

  if (db.prepare('SELECT COUNT(*) as c FROM tasks').get().c === 0) {
    const stmt = db.prepare('INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)');
    stmt.run('跨境合规文本采集-东南亚矿业法规', '采集东盟国家矿业投资合规相关法规文本', 'pending');
    stmt.run('论文存证与版本管理', '上传论文版本并生成哈希存证', 'in_progress');
    stmt.run('公开核验接口联调', '完成存证记录的公开核验接口对接', 'done');
  }

  if (db.prepare('SELECT COUNT(*) as c FROM theses').get().c === 0) {
    const stmt = db.prepare('INSERT INTO theses (xueshengXuehao, author, shangchuanzhe, pici, mingcheng, dangqianBanbenId) VALUES (?, ?, ?, ?, ?, ?)');
    stmt.run('2024001', '张三', '张三', '2024-第一批', '东南亚矿业跨境合规研究', 1);
    stmt.run('2024002', '李四', '李四', '2024-第一批', '紫金矿业海外投资法律风险分析', 2);
  }

  if (db.prepare('SELECT COUNT(*) as c FROM versions').get().c === 0) {
    const stmt = db.prepare('INSERT INTO versions (taskId, versionNumber, filename, hash) VALUES (?, ?, ?, ?)');
    stmt.run(1, 1, 'thesis_v1.pdf', 'a1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef1234567');
    stmt.run(2, 1, 'paper_v1.docx', 'b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef12345678');
  }
}

module.exports = db;
module.exports.initDB = initDB;
