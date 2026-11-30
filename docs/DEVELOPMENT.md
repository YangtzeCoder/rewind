# Rewind 开发指南

本文档概述项目技术栈、目录职责、本地开发与验证构建方式。具体实现细节以代码为准；修改特定模块时请结合 [后端约定](BACKEND.md) 或 [前端约定](FRONTEND.md)。

## 技术栈与运行形态

- **后端**：Go、Gin、Cobra、SQLite。
- **前端**：Vue 3、TypeScript、Vite、Pinia、Element Plus、Vue Router。
- **存储**：SQLite 保存元数据；本地文件系统保存各版本独立文件。
- **部署与发布**：单个 Go 进程通过 Go Embed 嵌入前端资源，同时提供 REST API 与管理后台；`scripts/build.sh` 用于跨平台构建，GitHub Actions 负责发布镜像和 GitHub Release。

## 目录职责

```text
.
├── backend/
│   ├── cmd/rewind/          # 程序入口
│   ├── internal/
│   │   ├── cli/             # CLI 命令、参数与环境变量
│   │   ├── server/          # 路由、HTTP Handler、认证中间件与响应
│   │   ├── auth/            # 管理员密码、会话与认证服务
│   │   ├── database/        # SQLite 初始化与数据访问层
│   │   ├── storage/         # 版本文件存储接口与本地实现
│   │   └── id/              # 实体与 Token ID 生成
│   └── http/                # 手工调试用 HTTP 示例
├── frontend/src/
│   ├── api/                 # HTTP 客户端与响应类型
│   ├── components/          # 复用组件
│   ├── layouts/             # 页面布局
│   ├── views/               # 路由页面
│   ├── stores/              # Pinia 状态
│   └── router/              # 路由与认证守卫
├── docs/                    # 开发与场景约定文档
├── scripts/                 # 构建、Skill 打包与演示数据脚本
├── skills/rewind/           # 分发给用户的 Rewind Agent Skill
├── Dockerfile               # 多架构镜像构建入口
└── .github/workflows/       # 发布工作流
```

以下构建产物目录不应直接编辑：

- `frontend/dist/`
- `backend/internal/server/web/dist/`
- `build/`（或发布脚本指定的输出目录）

## 本地开发

启动后端：

```bash
cd backend
REWIND_ADMIN_PASSWORD=123456 go run ./cmd/rewind serve \
  --listen 127.0.0.1:8080 \
  --data-dir ./data
```

启动前端（默认监听 `http://localhost:5173`，并将 `/api` 代理到 `http://localhost:8080`）：

```bash
cd frontend
npm run dev -- --host 127.0.0.1
```

可选地导入演示数据（发现同名演示项目时会停止，不覆盖已有数据）：

```bash
REWIND_ADMIN_PASSWORD=123456 python3 scripts/seed-demo.py
```

## 验证与构建

按改动范围运行最小验证（除非明确要求，不新建单元测试）：

```bash
cd backend && go test ./...
cd frontend && npm run type-check
cd frontend && npm run lint
cd frontend && npm run build
```

完整多平台发布构建：

```bash
./scripts/build.sh
```
