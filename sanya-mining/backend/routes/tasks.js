const express = require('express');
const db = require('../models/db');
const router = express.Router();

// 学生任务列表 GET /api/student/tasks
router.get('/', (req, res) => {
  const tasks = db.prepare('SELECT * FROM tasks ORDER BY createdAt DESC').all();
  res.json({ success: true, data: tasks });
});

// 上传论文版本 POST /api/student/tasks/:id/versions
router.post('/:id/versions', (req, res) => {
  const taskId = req.params.id;
  const { versionNumber, filename, hash } = req.body;
  const stmt = db.prepare('INSERT INTO versions (taskId, versionNumber, filename, hash) VALUES (?, ?, ?, ?)');
  const info = stmt.run(taskId, versionNumber || 1, filename || null, hash || null);
  res.json({ success: true, message: '版本上传成功', versionId: info.lastInsertRowid });
});

// 获取某任务的版本列表
router.get('/:id/versions', (req, res) => {
  const versions = db.prepare('SELECT * FROM versions WHERE taskId = ? ORDER BY versionNumber DESC').all(req.params.id);
  res.json({ success: true, data: versions });
});

module.exports = router;
