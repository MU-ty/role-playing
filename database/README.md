# 项目数据库设置指南

## 快速开始

### 1. 创建数据库

使用 MySQL 客户端连接到 MySQL 服务器后，执行：

```bash
mysql -u root -p < database/schema.sql
```

或在 MySQL 命令行中：

```sql
CREATE DATABASE role_playing;
USE role_playing;
SOURCE database/schema.sql;
```

### 2. 插入示例数据

```bash
mysql -u role_playing_user -p role_playing < database/seed.sql
```

或在 MySQL 命令行中：

```sql
USE role_playing;
SOURCE database/seed.sql;
```

## 环境配置

### MySQL 服务安装

#### Windows

1. 下载 MySQL: https://dev.mysql.com/downloads/mysql/
2. 运行安装程序并按照步骤安装
3. 配置 MySQL 服务

#### macOS (使用 Homebrew)

```bash
brew install mysql
brew services start mysql
```

#### Linux (Ubuntu/Debian)

```bash
sudo apt-get install mysql-server
sudo systemctl start mysql
```

### 后端环境配置

1. 复制 `.env.example` 为 `.env`：

```bash
cp backend/.env.example backend/.env
```

2. 编辑 `.env` 文件，配置数据库连接：

```env
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USER=root
DATABASE_PASSWORD=your_password
DATABASE_NAME=role_playing
```

### 初始化用户

使用安全的用户执行而不是 root：

```sql
-- 创建数据库用户
CREATE USER 'role_playing_user'@'localhost' IDENTIFIED BY 'secure_password';

-- 授予权限
GRANT ALL PRIVILEGES ON role_playing.* TO 'role_playing_user'@'localhost';

-- 刷新权限
FLUSH PRIVILEGES;
```

## 表结构说明

### users - 用户表
- `id`: UUID 主键
- `username`: 用户名（唯一）
- `email`: 邮箱（唯一）
- `password`: 加密后的密码
- `createdAt`: 创建时间
- `updatedAt`: 更新时间

### characters - 角色表
- `id`: UUID 主键
- `name`: 角色名称
- `description`: 角色描述
- `personality`: JSON 格式的性格设定
- `avatar`: 角色头像 URL
- `createdBy`: 创建者用户 ID
- `createdAt`: 创建时间
- `updatedAt`: 更新时间

### conversations - 对话表
- `id`: UUID 主键
- `userId`: 用户 ID（外键）
- `characterId`: 角色 ID（外键）
- `title`: 对话标题（可选）
- `createdAt`: 创建时间
- `updatedAt`: 更新时间

### messages - 消息表
- `id`: UUID 主键
- `conversationId`: 对话 ID（外键）
- `sender`: 发送者类型 (user/character)
- `content`: 消息内容
- `imageUrl`: 附加图片 URL（可选）
- `createdAt`: 创建时间

### files - 文件表
- `id`: UUID 主键
- `filename`: 存储的文件名
- `originalName`: 原始文件名
- `mimeType`: 文件类型
- `size`: 文件大小
- `uploadedBy`: 上传者用户 ID
- `uploadedAt`: 上传时间

## 数据库维护

### 备份数据库

```bash
mysqldump -u root -p role_playing > backup_role_playing.sql
```

### 恢复数据库

```bash
mysql -u root -p role_playing < backup_role_playing.sql
```

### 清空数据库

```sql
-- 谨慎使用！
DROP DATABASE role_playing;
CREATE DATABASE role_playing;
SOURCE database/schema.sql;
```

## 常见问题

### Q: 如何重置所有数据？
A: 使用上面的"清空数据库"命令。

### Q: 如何添加新的表字段？
A: 使用 ALTER TABLE 命令：
```sql
ALTER TABLE table_name ADD COLUMN new_column VARCHAR(255);
```

### Q: 如何查看表的结构？
A: 使用 DESCRIBE 命令：
```sql
DESCRIBE characters;
```
