const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../models/db');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'sanya-mining-secret';

// 注册 POST /api/auth/register
router.post('/register', (req, res) => {
  const { username, password, xueshengXuehao } = req.body;
  if (!username || !password) {
    return res.status(400).json({ success: false, message: '用户名和密码必填' });
  }
  const hashed = bcrypt.hashSync(password, 10);
  try {
    const stmt = db.prepare('INSERT INTO users (username, password, xueshengXuehao) VALUES (?, ?, ?)');
    const info = stmt.run(username, hashed, xueshengXuehao || null);
    res.json({ success: true, message: '注册成功', userId: info.lastInsertRowid });
  } catch (e) {
    res.status(400).json({ success: false, message: '用户名已存在' });
  }
});

// 登录 POST /api/auth/login
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ success: false, message: '用户名或密码错误' });
  }
  const token = jwt.sign({ userId: user.id, username: user.username }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ success: true, token, user: { id: user.id, username: user.username } });
});

module.exports = router;
