# Rewind

Rewind 是面向 AI Agent 的开源、自托管文件备份与版本管理服务。

## 项目功能

- 按项目集中管理文件备份和历史版本。
- 支持在管理后台查看、预览和下载任意备份版本。
- 可由 AI Agent 自动备份、查询和恢复文件。
- 提供项目概览和文件版本统计。
- 支持自托管部署和数据持久化。

本地开发、目录结构、验证和发布流程见 [开发指南](docs/DEVELOPMENT.md)。

## Docker 部署

从 GitHub Container Registry 拉取镜像并启动服务。首次启动前需设置管理员初始密码，默认将数据保存在 `/data`（Docker Volume）：

```bash
export REWIND_ADMIN_PASSWORD='替换为强密码'
docker run -d --name rewind \
  -p 8080:8080 \
  -v rewind-data:/data \
  -e REWIND_ADMIN_PASSWORD \
  ghcr.io/yangtzecoder/rewind:latest
```

可使用指定版本标签（如 `ghcr.io/yangtzecoder/rewind:v1.2.3`）；自定义数据目录时可在镜像名后传入 `serve --data-dir <目录>` 并挂载对应卷。首次初始化后，管理员密码保存在数据目录中，后续修改环境变量不会覆盖已有密码。

## 安装 Agent Skill

需要 Node.js（`npx skills` 要求 Node.js 22.20 及以上）和 Python 3。在项目目录执行以下命令，按提示选择要安装的 Agent：

```bash
npx skills add https://github.com/YangtzeCoder/rewind
```

添加 `-g` 可安装到用户级目录；也可直接通过已部署 Rewind 服务的 HTTPS 地址安装。

## 配置和使用

1. 在 Rewind 管理后台创建项目和全局 API Token，记录项目 ID。
2. 告知 Agent 使用 Rewind，按引导完成服务地址、项目 ID 和 Token 配置（支持全局或项目级配置）。请通过 Agent 平台的安全密钥输入方式提供 Token，切勿粘贴到普通聊天或提交配置文件。
3. 直接向 Agent 发起请求，例如“备份 `docs/design.md`”“查看 `docs/design.md` 的备份历史”或“恢复到指定版本”。
4. 如需自动备份时机，可在所用 Agent 的项目指令文件中自行约定；详细配置规则与交互行为见 [Rewind Skill 说明](skills/rewind/SKILL.md)。

## 开源协议

本项目采用 [MIT 协议](LICENSE)。
