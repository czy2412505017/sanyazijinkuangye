const express = require('express');
const db = require('../models/db');
const router = express.Router();

// 区块链浏览器概览 GET /api/explorer/overview
router.get('/overview', (req, res) => {
  const thesisCount = db.prepare('SELECT COUNT(*) as c FROM theses').get().c;
  const versionCount = db.prepare('SELECT COUNT(*) as c FROM versions').get().c;
  const userCount = db.prepare('SELECT COUNT(*) as c FROM users').get().c;
  const recent = db.prepare('SELECT * FROM theses ORDER BY createdAt DESC LIMIT 5').all();
  res.json({
    success: true,
    data: {
      totalTheses: thesisCount,
      totalVersions: versionCount,
      totalUsers: userCount,
      recentRecords: recent
    }
  });
});

module.exports = router;
