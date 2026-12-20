const app = require('./app');
const db = require('./models/db');

// 初始化数据库（先建表，再启动服务）
db.initDB();

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 后端服务已启动：http://localhost:${PORT}`);
  console.log(`📚 API 文档基址：http://localhost:${PORT}/api`);
});
