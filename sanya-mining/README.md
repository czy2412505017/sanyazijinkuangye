# 三亚紫金矿业跨境合规文本采集与前端展示平台

> React + Node.js + SQLite 前后端分离全栈项目

## 技术栈

- **前端**：React 18 + Vite + Ant Design + React Router + Axios
- **后端**：Node.js + Express + JWT + bcryptjs
- **数据库**：SQLite（better-sqlite3）
- **部署**：前端 Vercel / 后端 Render

## 项目结构

```
sanya-mining/
├── frontend/          # React前端
│   ├── src/
│   │   ├── pages/     # 页面：Home/Tasks/Verify/Explorer/Auth
│   │   ├── components/
│   │   ├── router/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── backend/           # Node.js后端
│   ├── routes/        # auth/tasks/theses/verify/explorer
│   ├── models/db.js   # SQLite数据库
│   ├── middleware/
│   ├── app.js
│   ├── server.js
│   └── package.json
├── database/          # SQLite数据库文件
│   └── cunzheng.sqlite
└── README.md
```

## 本地运行

### 后端
```bash
cd backend
npm install
npm run dev
# 后端运行在 http://localhost:3001
```

### 前端
```bash
cd frontend
npm install
npm run dev
# 前端运行在 http://localhost:5173
```

## API 接口

| 接口 | URL | 说明 |
|------|-----|------|
| 注册 | POST /api/auth/register | 用户注册 |
| 登录 | POST /api/auth/login | 用户登录 |
| 任务列表 | GET /api/student/tasks | 学生任务列表 |
| 上传版本 | POST /api/student/tasks/:id/versions | 上传论文版本 |
| 公开核验 | GET /api/verify?hash=xxx | 公开核验 |
| 存证列表 | GET /api/theses | 存证记录列表 |
| 浏览器概览 | GET /api/explorer/overview | 区块链概览 |

## 部署

### 后端部署（Render）
1. 推送代码到 GitHub
2. 在 Render 新建 Web Service，连接仓库
3. 根目录设为 `backend`，构建命令 `npm install`，启动命令 `npm start`
4. 获得后端 URL，如 `https://sanya-mining-api.onrender.com`

### 前端部署（Vercel）
1. 在 Vercel 导入 GitHub 仓库
2. 根目录设为 `frontend`
3. 环境变量 `VITE_API_URL` = 后端线上地址 + `/api`
4. 获得前端 URL，如 `https://sanya-mining.vercel.app`

## 数据库管理工具

SQLite 可用以下工具查看：
- **DB Browser for SQLite**（桌面端，推荐）
- **VS Code 插件**：SQLite Viewer
- 命令行：`sqlite3 database/cunzheng.sqlite`

## 实验报告填写参考

- 项目URL：前端 Vercel 地址
- 后端接口基址：后端 Render 地址 + `/api`
- 数据库：SQLite，cunzheng.sqlite
- 字段：id / xueshengXuehao / author / shangchuanzhe / pici / mingcheng / dangqianBanbenId
