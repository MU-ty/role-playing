# 🎭 角色扮演 AI 对话平台 - 项目完整概览

## 📌 项目简介

这是一个**完整的、开箱即用的 Web 全栈应用模板**，用于构建一个角色扮演 AI 对话平台。用户可以与各种虚拟角色进行实时对话，AI 根据角色的个性特征提供符合人设的回复。

## 🎯 项目目标

- 🎨 提供一个**现代化的前端界面**，支持角色选择和对话交互
- 🔧 实现一个**高效的后端 API**，处理用户认证、角色管理、对话存储
- 💾 设计**规范的数据库架构**，支持复杂的关系映射
- 🤖 集成**大模型 AI**，实现智能的角色回复
- ⚡ 支持**实时通信**，提供流式消息传输和实时推送

## 📊 项目结构一览

```
role-playing/
├── README.md                  # 项目主文档
├── GETTING_STARTED.md         # 快速开始指南
├── CHECKLIST.md               # 初始化检查清单
├── setup.bat / setup.sh       # 自动化设置脚本
├── .gitignore
│
├── frontend/                  # 🎨 Vue3 前端应用
│   ├── src/
│   │   ├── api/              # Axios API 客户端
│   │   ├── stores/           # Pinia 状态管理
│   │   ├── components/       # Vue 组件
│   │   ├── views/            # 页面视图
│   │   ├── assets/           # 静态资源
│   │   ├── main.js
│   │   └── App.vue
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/                   # 🔧 NestJS 后端应用
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/         # 认证模块
│   │   │   ├── user/         # 用户模块
│   │   │   ├── character/    # 角色模块
│   │   │   ├── conversation/ # 对话模块
│   │   │   └── message/      # 消息模块
│   │   ├── common/
│   │   ├── config/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── database/                  # 💾 数据库脚本
│   ├── schema.sql            # 表结构定义
│   ├── seed.sql              # 示例数据
│   └── README.md
│
└── docs/                      # 📚 文档
    ├── 项目规划.md           # 详细规划
    ├── API文档.md            # API 参考
    ├── 初始化总结.md         # 初始化报告
    └── PROJECT_OVERVIEW.md   # 本文件
```

## 🚀 快速开始（5 分钟）

### 前置条件
```bash
# 检查 Node.js
node --version    # 需要 18+

# 检查 npm
npm --version

# 检查 MySQL
mysql --version   # 需要 5.7+ 或 8.0+
```

### 1️⃣ 数据库初始化
```bash
# 创建数据库并导入表结构
mysql -u root -p < database/schema.sql

# 导入示例数据
mysql -u role_playing -p role_playing < database/seed.sql
```

### 2️⃣ 后端启动
```bash
cd backend
cp .env.example .env  # 配置数据库连接
npm install
npm run start:dev
# 后端运行在 http://localhost:3000
```

### 3️⃣ 前端启动（新终端）
```bash
cd frontend
npm install
npm run dev
# 前端运行在 http://localhost:5173
```

### 4️⃣ 访问应用
打开浏览器访问: **http://localhost:5173**

## 💻 技术栈详解

### 前端技术

| 技术 | 用途 | 版本 |
|------|------|------|
| **Vue 3** | UI 框架 | 3.3+ |
| **Vite** | 构建工具 | 4.4+ |
| **Pinia** | 状态管理 | 2.1+ |
| **Axios** | HTTP 客户端 | 1.5+ |
| **Element Plus** | UI 组件库 | 2.4+ |

**前端功能**:
- 📱 响应式布局
- 🔐 JWT 认证
- 🎯 角色选择界面
- 💬 实时对话界面
- 📸 图片上传
- 📜 对话历史

### 后端技术

| 技术 | 用途 | 版本 |
|------|------|------|
| **NestJS** | 框架 | 10.2+ |
| **Express** | Web 服务器 | (NestJS 内置) |
| **TypeORM** | ORM | 0.3+ |
| **MySQL** | 数据库 | 5.7+ / 8.0+ |
| **JWT** | 认证 | 11.0+ |
| **Socket.io** | 实时通信 | 4.5+ |

**后端功能**:
- 🔐 用户认证和授权
- 👤 用户管理
- 🎭 角色 CRUD 操作
- 💬 对话管理
- 📨 消息存储和检索
- 📤 文件上传处理
- 🤖 AI 模型集成
- ⚡ WebSocket 实时通信
- 🔄 流式消息传输

### 数据库架构

```sql
-- 用户表
users (id, username, email, password, createdAt)

-- 角色表  
characters (id, name, description, personality, avatar, createdBy)

-- 对话表
conversations (id, userId, characterId, title, createdAt)

-- 消息表
messages (id, conversationId, sender, content, imageUrl, createdAt)

-- 文件表
files (id, filename, mimeType, size, uploadedBy, uploadedAt)
```

## 📖 详细文档导航

### 🚀 快速上手
- [GETTING_STARTED.md](./GETTING_STARTED.md) - 详细的安装和运行指南
- [setup.bat / setup.sh](./setup.sh) - 自动化设置脚本

### 📚 深入了解
- [docs/项目规划.md](./docs/项目规划.md) - 项目分阶段规划和技术选型
- [docs/API文档.md](./docs/API文档.md) - 完整的 API 端点文档
- [docs/初始化总结.md](./docs/初始化总结.md) - 项目初始化报告

### 💾 数据库相关
- [database/README.md](./database/README.md) - 数据库配置和维护指南
- [database/schema.sql](./database/schema.sql) - 数据库表结构
- [database/seed.sql](./database/seed.sql) - 示例数据

### ✅ 检查和管理
- [CHECKLIST.md](./CHECKLIST.md) - 初始化检查清单
- [README.md](./README.md) - 项目总览

## 🔄 开发工作流

### 前端开发

```bash
cd frontend

# 开发模式（热更新）
npm run dev

# 生产构建
npm run build

# 预览生产构建
npm run preview

# 代码检查和格式化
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

# 单元测试
npm run test

# 测试覆盖率
npm run test:cov
```

## 📋 API 端点总览

### 认证
- `POST /api/auth/register` - 注册
- `POST /api/auth/login` - 登录
- `GET /api/auth/me` - 获取当前用户

### 角色
- `GET /api/characters` - 获取角色列表
- `GET /api/characters/:id` - 获取角色详情
- `POST /api/characters` - 创建角色
- `PUT /api/characters/:id` - 更新角色
- `DELETE /api/characters/:id` - 删除角色

### 对话
- `GET /api/conversations` - 获取对话列表
- `POST /api/conversations` - 创建对话
- `GET /api/conversations/:id` - 获取对话详情
- `POST /api/conversations/:id/messages` - 发送消息
- `GET /api/conversations/:id/messages` - 获取消息

### 文件
- `POST /api/upload` - 上传文件
- `GET /api/files/:id` - 获取文件
- `DELETE /api/files/:id` - 删除文件

## 🎯 开发路线图

### Phase 1: 基础框架（1-2周）
- [x] 项目初始化和结构搭建
- [ ] 用户认证系统
- [ ] 基础 UI 组件

### Phase 2: 核心功能（3-6周）
- [ ] 角色选择和管理
- [ ] 对话基础功能
- [ ] 消息存储和查询
- [ ] 大模型 API 集成

### Phase 3: 高级功能（7-10周）
- [ ] 实时通信 (WebSocket)
- [ ] 流式消息传输
- [ ] 图片上传和处理
- [ ] 对话历史优化

### Phase 4: 优化和部署（11-12周）
- [ ] 性能优化
- [ ] 测试（单元测试、E2E 测试）
- [ ] Docker 容器化
- [ ] 部署上线

## 🔧 环境配置示例

### MySQL 配置
```bash
# 创建数据库用户
mysql> CREATE USER 'role_playing_user'@'localhost' IDENTIFIED BY 'password';
mysql> GRANT ALL PRIVILEGES ON role_playing.* TO 'role_playing_user'@'localhost';
mysql> FLUSH PRIVILEGES;
```

### 后端 .env 配置
```env
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USER=role_playing_user
DATABASE_PASSWORD=password
DATABASE_NAME=role_playing
JWT_SECRET=your_super_secret_key
JWT_EXPIRATION=24h
NODE_ENV=development
PORT=3000
OPENAI_API_KEY=sk-xxxxxx
```

### 前端代理配置
```javascript
// vite.config.js 已配置代理
proxy: {
  '/api': {
    target: 'http://localhost:3000',
    changeOrigin: true
  }
}
```

## 🐛 常见问题解决

### Q: 前端无法连接后端？
**A**: 
1. 确认后端运行在 3000 端口
2. 检查 CORS 配置
3. 检查防火墙设置

### Q: 数据库连接错误？
**A**:
1. 确认 MySQL 服务正在运行
2. 检查 .env 文件配置
3. 检查数据库用户权限

### Q: 依赖安装失败？
**A**:
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

### Q: 需要更改端口？
**A**: 
- 前端: 编辑 `frontend/vite.config.js` 中的 `port`
- 后端: 编辑 `backend/.env` 中的 `PORT`

## 📦 项目依赖

### 前端依赖
```
vue@3.3.4
pinia@2.1.6
axios@1.5.0
element-plus@2.4.1
```

### 后端依赖
```
@nestjs/common@10.2.8
@nestjs/core@10.2.8
@nestjs/typeorm@9.0.1
typeorm@0.3.17
mysql2@3.6.5
passport-jwt@4.0.1
```

## 🚢 部署指南

### 前端部署
```bash
cd frontend
npm run build
# 将 dist 目录上传到 Web 服务器
```

### 后端部署
```bash
cd backend
npm run build
# 使用 PM2 或 Docker 启动
pm2 start dist/main.js --name "role-playing-api"
```

### Docker 部署
```bash
# 构建镜像
docker build -t role-playing-api .

# 运行容器
docker run -p 3000:3000 role-playing-api
```

## 📞 获取帮助

- 📖 查看完整文档: [GETTING_STARTED.md](./GETTING_STARTED.md)
- 🔍 API 参考: [docs/API文档.md](./docs/API文档.md)
- 📋 项目规划: [docs/项目规划.md](./docs/项目规划.md)
- ✅ 检查清单: [CHECKLIST.md](./CHECKLIST.md)

## 📝 许可证

MIT License - 详见 LICENSE 文件

## 👥 贡献

欢迎提交 Pull Request 和 Issue！

---

## ✨ 项目特色

✅ **开箱即用** - 完整的工程框架，无需从零开始  
✅ **现代技术** - 使用最新的前后端技术栈  
✅ **详细文档** - 从快速开始到 API 参考的完整文档  
✅ **最佳实践** - 遵循行业最佳实践的代码结构  
✅ **可扩展性** - 清晰的模块化架构，易于扩展  
✅ **多功能** - 支持实时通信、文件上传、AI 集成等  

---

**项目状态**: ✅ 已初始化，准备开发  
**最后更新**: 2024-01-21  
**下一步**: 按照 GETTING_STARTED.md 启动开发！

🎉 祝你开发愉快！
