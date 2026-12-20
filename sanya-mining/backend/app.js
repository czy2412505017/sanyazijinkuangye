const express = require('express');
const cors = require('cors');
const path = require('path');
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const thesisRoutes = require('./routes/theses');
const verifyRoutes = require('./routes/verify');
const explorerRoutes = require('./routes/explorer');

const app = express();

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态文件（上传的论文等）
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 路由
app.use('/api/auth', authRoutes);
app.use('/api/student/tasks', taskRoutes);
app.use('/api/theses', thesisRoutes);
app.use('/api/verify', verifyRoutes);
app.use('/api/explorer', explorerRoutes);

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '三亚紫金矿业跨境合规平台后端运行中' });
});

// 根路径
app.get('/', (req, res) => {
  res.json({ message: '三亚紫金矿业跨境合规文本采集与前端展示平台 API', version: '1.0.0' });
});

module.exports = app;
