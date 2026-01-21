# API 文档

## 基础信息

- **基础 URL**: `http://localhost:3000/api`
- **认证**: JWT Token (Bearer)
- **内容类型**: application/json

## 认证模块

### 1. 用户注册

```
POST /auth/register
```

**请求体:**
```json
{
  "username": "新用户",
  "email": "user@example.com",
  "password": "password123"
}
```

**成功响应 (201):**
```json
{
  "id": "user-uuid",
  "username": "新用户",
  "email": "user@example.com",
  "createdAt": "2024-01-21T10:00:00Z"
}
```

### 2. 用户登录

```
POST /auth/login
```

**请求体:**
```json
{
  "username": "用户名",
  "password": "密码"
}
```

**成功响应 (200):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "user-uuid",
    "username": "用户名",
    "email": "user@example.com"
  }
}
```

### 3. 获取当前用户

```
GET /auth/me
```

**请求头:**
```
Authorization: Bearer {accessToken}
```

**成功响应 (200):**
```json
{
  "id": "user-uuid",
  "username": "用户名",
  "email": "user@example.com",
  "createdAt": "2024-01-21T10:00:00Z"
}
```

## 角色管理

### 1. 获取所有角色

```
GET /characters
```

**查询参数:**
- `limit`: 返回数量限制（默认 20）
- `offset`: 分页偏移（默认 0）

**成功响应 (200):**
```json
[
  {
    "id": "char-001",
    "name": "魔法少女小月",
    "description": "一个充满魔法能力的少女...",
    "personality": {
      "traits": ["活泼", "善良", "坚强"],
      "likes": ["魔法", "正义", "朋友"],
      "dislikes": ["邪恶", "欺骗"]
    },
    "avatar": "/avatars/moon-girl.png",
    "createdAt": "2024-01-20T10:00:00Z"
  }
]
```

### 2. 获取单个角色

```
GET /characters/{id}
```

**成功响应 (200):**
```json
{
  "id": "char-001",
  "name": "魔法少女小月",
  "description": "一个充满魔法能力的少女...",
  "personality": {...},
  "avatar": "/avatars/moon-girl.png",
  "createdAt": "2024-01-20T10:00:00Z"
}
```

### 3. 创建角色

```
POST /characters
```

**请求头:**
```
Authorization: Bearer {accessToken}
```

**请求体:**
```json
{
  "name": "新角色",
  "description": "角色描述",
  "personality": {
    "traits": ["特性1", "特性2"],
    "likes": ["喜好1"],
    "dislikes": ["厌恶1"],
    "background": "背景故事"
  },
  "avatar": "/avatars/new-char.png"
}
```

**成功响应 (201):**
```json
{
  "id": "char-new-uuid",
  "name": "新角色",
  "description": "角色描述",
  "personality": {...},
  "avatar": "/avatars/new-char.png",
  "createdAt": "2024-01-21T10:00:00Z"
}
```

### 4. 更新角色

```
PUT /characters/{id}
```

**请求头:**
```
Authorization: Bearer {accessToken}
```

**请求体:** (与创建相同的字段的子集)

**成功响应 (200):**
```json
{
  "id": "char-001",
  "name": "更新后的角色名",
  "description": "更新后的描述",
  "personality": {...},
  "avatar": "/avatars/updated-char.png",
  "updatedAt": "2024-01-21T10:30:00Z"
}
```

### 5. 删除角色

```
DELETE /characters/{id}
```

**请求头:**
```
Authorization: Bearer {accessToken}
```

**成功响应 (204):**
```
No Content
```

## 对话管理

### 1. 获取对话列表

```
GET /conversations
```

**请求头:**
```
Authorization: Bearer {accessToken}
```

**成功响应 (200):**
```json
[
  {
    "id": "conv-001",
    "userId": "user-uuid",
    "characterId": "char-001",
    "title": "与魔法少女的对话",
    "createdAt": "2024-01-21T10:00:00Z",
    "updatedAt": "2024-01-21T10:00:00Z"
  }
]
```

### 2. 创建对话

```
POST /conversations
```

**请求头:**
```
Authorization: Bearer {accessToken}
```

**请求体:**
```json
{
  "characterId": "char-001",
  "title": "与魔法少女的对话"
}
```

**成功响应 (201):**
```json
{
  "id": "conv-new-uuid",
  "userId": "user-uuid",
  "characterId": "char-001",
  "title": "与魔法少女的对话",
  "createdAt": "2024-01-21T10:00:00Z"
}
```

### 3. 获取对话详情

```
GET /conversations/{id}
```

**请求头:**
```
Authorization: Bearer {accessToken}
```

**成功响应 (200):**
```json
{
  "id": "conv-001",
  "userId": "user-uuid",
  "characterId": "char-001",
  "title": "与魔法少女的对话",
  "messages": [
    {
      "id": "msg-001",
      "sender": "user",
      "content": "你好！",
      "createdAt": "2024-01-21T10:00:00Z"
    },
    {
      "id": "msg-002",
      "sender": "character",
      "content": "你好呀！很高兴认识你！",
      "createdAt": "2024-01-21T10:00:05Z"
    }
  ],
  "createdAt": "2024-01-21T10:00:00Z"
}
```

### 4. 发送消息

```
POST /conversations/{conversationId}/messages
```

**请求头:**
```
Authorization: Bearer {accessToken}
```

**请求体:**
```json
{
  "content": "你最近在做什么？",
  "imageUrl": null
}
```

**成功响应 (201):**
```json
{
  "id": "msg-003",
  "conversationId": "conv-001",
  "sender": "user",
  "content": "你最近在做什么？",
  "createdAt": "2024-01-21T10:05:00Z"
}
```

### 5. 获取对话消息

```
GET /conversations/{conversationId}/messages
```

**请求头:**
```
Authorization: Bearer {accessToken}
```

**查询参数:**
- `limit`: 返回消息数量（默认 50）
- `offset`: 分页偏移（默认 0）

**成功响应 (200):**
```json
[
  {
    "id": "msg-001",
    "conversationId": "conv-001",
    "sender": "user",
    "content": "你好！",
    "imageUrl": null,
    "createdAt": "2024-01-21T10:00:00Z"
  },
  {
    "id": "msg-002",
    "conversationId": "conv-001",
    "sender": "character",
    "content": "你好呀！很高兴认识你！",
    "imageUrl": null,
    "createdAt": "2024-01-21T10:00:05Z"
  }
]
```

## 文件管理

### 1. 上传文件

```
POST /upload
```

**请求头:**
```
Authorization: Bearer {accessToken}
Content-Type: multipart/form-data
```

**表单数据:**
- `file`: 文件对象

**成功响应 (201):**
```json
{
  "id": "file-001",
  "filename": "1705830000000-image.jpg",
  "originalName": "image.jpg",
  "mimeType": "image/jpeg",
  "size": 256000,
  "url": "/uploads/1705830000000-image.jpg",
  "uploadedAt": "2024-01-21T10:00:00Z"
}
```

### 2. 获取文件

```
GET /files/{id}
```

**请求头:**
```
Authorization: Bearer {accessToken}
```

**成功响应 (200):**
```json
{
  "id": "file-001",
  "filename": "1705830000000-image.jpg",
  "originalName": "image.jpg",
  "mimeType": "image/jpeg",
  "size": 256000,
  "url": "/uploads/1705830000000-image.jpg",
  "uploadedAt": "2024-01-21T10:00:00Z"
}
```

### 3. 删除文件

```
DELETE /files/{id}
```

**请求头:**
```
Authorization: Bearer {accessToken}
```

**成功响应 (204):**
```
No Content
```

## 错误响应

所有端点的错误响应格式如下：

```json
{
  "statusCode": 400,
  "message": "错误信息",
  "error": "Bad Request"
}
```

### 常见错误码

- `400` - 请求参数错误
- `401` - 未认证（缺少或无效的 token）
- `403` - 禁止访问（无权限）
- `404` - 资源不存在
- `409` - 冲突（如用户名已存在）
- `500` - 服务器错误

## WebSocket 实时通信

### 连接

```javascript
const socket = io('http://localhost:3000', {
  auth: {
    token: accessToken
  }
})
```

### 事件

#### 监听事件

```javascript
// 连接成功
socket.on('connect', () => {
  console.log('已连接')
})

// 接收消息
socket.on('message', (data) => {
  console.log('收到消息:', data)
})

// 流式消息更新
socket.on('message:stream', (data) => {
  console.log('流式消息块:', data.chunk)
})

// 断开连接
socket.on('disconnect', () => {
  console.log('已断开连接')
})
```

#### 发送事件

```javascript
// 发送消息
socket.emit('message:send', {
  conversationId: 'conv-001',
  content: '你好！'
})

// 键入指示器
socket.emit('typing', {
  conversationId: 'conv-001',
  isTyping: true
})
```

---

更多信息请参考 [项目规划](./项目规划.md) 文档。
