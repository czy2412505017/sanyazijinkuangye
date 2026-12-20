const express = require('express');
const db = require('../models/db');
const router = express.Router();

// 公开核验 GET /api/verify?hash=xxx 或 ?id=xxx
router.get('/', (req, res) => {
  const { hash, id } = req.query;
  let record = null;
  if (id) {
    record = db.prepare('SELECT * FROM theses WHERE id = ?').get(id);
  } else if (hash) {
    record = db.prepare('SELECT * FROM versions WHERE hash = ?').get(hash);
  }
  if (!record) {
    return res.json({ success: false, verified: false, message: '未找到对应存证记录' });
  }
  res.json({ success: true, verified: true, data: record });
});

module.exports = router;
