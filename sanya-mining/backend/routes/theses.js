const express = require('express');
const db = require('../models/db');
const router = express.Router();

// 存证记录列表 GET /api/theses
router.get('/', (req, res) => {
  const theses = db.prepare('SELECT * FROM theses ORDER BY createdAt DESC').all();
  res.json({ success: true, data: theses });
});

// 新建存证 POST /api/theses
router.post('/', (req, res) => {
  const { xueshengXuehao, author, shangchuanzhe, pici, mingcheng, dangqianBanbenId } = req.body;
  const stmt = db.prepare(`INSERT INTO theses (xueshengXuehao, author, shangchuanzhe, pici, mingcheng, dangqianBanbenId) 
    VALUES (?, ?, ?, ?, ?, ?)`);
  const info = stmt.run(xueshengXuehao, author, shangchuanzhe, pici, mingcheng, dangqianBanbenId || null);
  res.json({ success: true, message: '存证成功', id: info.lastInsertRowid });
});

module.exports = router;
