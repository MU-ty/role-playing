@echo off
REM 角色扮演AI对话平台 - 项目启动脚本

echo.
echo ============================================
echo 角色扮演AI对话平台 - 项目初始化
echo ============================================
echo.

REM 检查 Node.js 是否安装
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [错误] 未检测到 Node.js，请先安装 Node.js 18+
    pause
    exit /b 1
)

echo [✓] 已检测到 Node.js
node --version

echo.
echo [*] 开始初始化项目...
echo.

REM 创建必要的目录
if not exist "backend\node_modules" (
    echo [*] 安装后端依赖...
    cd backend
    call npm install
    cd ..
)

if not exist "frontend\node_modules" (
    echo [*] 安装前端依赖...
    cd frontend
    call npm install
    cd ..
)

REM 检查是否存在 .env 文件
if not exist "backend\.env" (
    echo [*] 复制环境配置文件...
    copy backend\.env.example backend\.env
    echo [!] 请编辑 backend\.env 文件，配置数据库连接信息
)

echo.
echo ============================================
echo 初始化完成！
echo ============================================
echo.
echo 后续步骤：
echo.
echo 1. 配置数据库 (MySQL)
echo    - 执行: mysql -u root -p ^< database/schema.sql
echo    - 导入示例数据: mysql -u root -p role_playing ^< database/seed.sql
echo.
echo 2. 配置后端环境变量
echo    - 编辑: backend\.env
echo    - 设置数据库连接信息
echo.
echo 3. 启动后端开发服务器
echo    - 执行: cd backend ^&^& npm run start:dev
echo    - 访问: http://localhost:3000/api
echo.
echo 4. 启动前端开发服务器 (新终端)
echo    - 执行: cd frontend ^&^& npm run dev
echo    - 访问: http://localhost:5173
echo.
echo 5. 更多信息请查看 GETTING_STARTED.md 文档
echo.
echo ============================================
echo.

pause
