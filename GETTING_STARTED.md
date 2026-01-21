# 项目快速开始指南

## 📦 项目初始化

### 前置条件
- Node.js 18+ 或更高版本
- npm 或 yarn
- MySQL 5.7+ 或 8.0+
- Git

### 项目结构
```
role-playing/
├── frontend/          # Vue3 前端应用
│   ├── src/
│   │   ├── components/    # Vue 组件
│   │   ├── views/        # 页面视图
│   │   ├── stores/       # Pinia 状态管理
│   │   ├── api/          # API 客户端
│   │   ├── assets/       # 静态资源
│   │   ├── App.vue
│   │   └── main.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/           # Node.js 后端服务
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/         # 认证模块
│   │   │   ├── user/         # 用户模块
│   │   │   ├── character/    # 角色模块
│   │   │   ├── conversation/ # 对话模块
│   │   │   └── message/      # 消息模块
│   │   ├── common/           # 公共工具
│   │   ├── config/           # 配置文件
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   └── dist/
│
├── database/          # 数据库脚本
│   ├── schema.sql     # 数据库表结构
│   ├── seed.sql       # 示例数据
│   └── README.md      # 数据库文档
│
├── docs/              # 项目文档
│   ├── 项目规划.md    # 项目规划
│   ├── API文档.md     # API 文档
│   └── ...
│
├── .gitignore
└── README.md
```

## 🚀 快速启动

### 1. 数据库初始化

#### MySQL 安装与启动

```bash
# Windows: 使用 MySQL 安装程序
# macOS: 
brew install mysql && brew services start mysql

# Linux (Ubuntu):
sudo apt-get install mysql-server && sudo systemctl start mysql
```

#### 创建数据库

```bash
# 进入 MySQL 命令行
mysql -u root -p

# 在 MySQL 中执行
CREATE DATABASE role_playing;
USE role_playing;
SOURCE /path/to/database/schema.sql;
SOURCE /path/to/database/seed.sql;
```

### 2. 后端启动

```bash
cd backend

# 复制环境配置
cp .env.example .env

# 编辑 .env 配置数据库连接
# 将 DATABASE_PASSWORD 改为你的 MySQL 密码

# 安装依赖
npm install

# 启动开发服务器
npm run start:dev

# 服务器将在 http://localhost:3000 启动
```

### 3. 前端启动

```bash
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 前端将在 http://localhost:5173 启动
```

### 4. 访问应用

打开浏览器访问：http://localhost:5173

## 📋 开发工作流

### 前端开发
```bash
cd frontend

# 开发模式（热更新）
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 代码格式化
npm run lint
```

### 后端开发
```bash
cd backend

# 开发模式（自动重启）
npm run start:dev

# 生产构建
npm run build

# 生产模式
npm run start:prod

# 测试
npm run test

# 代码格式化
npm run lint
```

## 🔧 环境配置

### 后端 .env 配置示例

```env
# 数据库配置
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USER=root
DATABASE_PASSWORD=your_password
DATABASE_NAME=role_playing

# JWT 配置
JWT_SECRET=your_super_secret_jwt_key_12345
JWT_EXPIRATION=24h

# 应用配置
NODE_ENV=development
PORT=3000

# 大模型 API 配置（可选）
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxx

# 文件上传配置
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5242880
```

## 🔌 API 端点

### 认证相关
- `POST /api/auth/register` - 注册新用户
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/logout` - 用户登出
- `GET /api/auth/me` - 获取当前用户信息

### 角色管理
- `GET /api/characters` - 获取所有角色
- `GET /api/characters/:id` - 获取角色详情
- `POST /api/characters` - 创建新角色
- `PUT /api/characters/:id` - 更新角色
- `DELETE /api/characters/:id` - 删除角色

### 对话管理
- `GET /api/conversations` - 获取用户的对话列表
- `GET /api/conversations/:id` - 获取对话详情
- `POST /api/conversations` - 创建新对话
- `GET /api/conversations/:id/messages` - 获取对话消息
- `POST /api/conversations/:id/messages` - 发送消息

### 文件管理
- `POST /api/upload` - 上传文件
- `GET /api/files/:id` - 获取文件
- `DELETE /api/files/:id` - 删除文件

## 🐛 常见问题解决

### Q: 前端无法连接后端？
A: 检查后端是否运行在 3000 端口，以及 CORS 配置是否正确。

### Q: 数据库连接错误？
A: 
1. 确认 MySQL 服务正在运行
2. 检查 .env 文件中的数据库配置
3. 确认数据库用户有正确的权限

### Q: 端口被占用？
A: 
```bash
# Windows - 查找占用端口的进程
netstat -ano | findstr :3000

# macOS/Linux
lsof -i :3000

# 可以在 package.json 中修改端口
```

### Q: 依赖安装失败？
A:
```bash
# 清除 npm 缓存
npm cache clean --force

# 重新安装
npm install
```

## 📚 进阶配置

### WebSocket 实时通信

后端已配置 Socket.io 支持，用于实现实时消息和流式回复。

### 文件上传

文件将存储在 `backend/uploads` 目录中。可在 .env 中配置：
- `UPLOAD_PATH`: 上传目录
- `MAX_FILE_SIZE`: 最大文件大小（字节）

### 大模型集成

需要配置大模型 API（如 OpenAI、Claude）：
1. 在 .env 中设置 API 密钥
2. 实现对应的 AI 服务模块

## 🚢 部署指南

### 前端部署
```bash
cd frontend
npm run build

# 将 dist 目录部署到 Web 服务器（Nginx、Apache 等）
```

### 后端部署
```bash
cd backend
npm run build

# 使用 PM2 启动生产服务
pm2 start dist/main.js --name "role-playing-api"
```

## 📖 更多文档

- [项目规划](./docs/项目规划.md)
- [数据库配置](./database/README.md)
- [API 详细文档](./docs/API文档.md)

## 🤝 贡献指南

欢迎贡献！请遵循以下步骤：
1. Fork 本项目
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启一个 Pull Request

## 📝 许可证

本项目采用 MIT 许可证

## 📞 支持

有问题？请在项目主页提交 Issue 或 Discussion。

---

祝你开发愉快！🎉
