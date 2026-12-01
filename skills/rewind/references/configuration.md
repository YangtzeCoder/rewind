# 配置 Rewind

项目配置位于项目根目录的 `.rewind/config.json`，全局配置位于 `~/.rewind/config.json`。项目配置按字段优先，缺失字段从全局配置继承。本地配置文件存在但内容无效时，报告配置错误，不要回退到全局配置。

## 仅补项目 ID

项目配置文件不存在，且脚本只报告缺少 `project_id` 时，URL 和 Token 已可用。只向用户询问项目 ID，并将它保存到当前项目。

```sh
python3 "<skill-directory>/scripts/rewind.py" --project-root ROOT configure --project PROJECT_ID
```

## 首次配置或更换凭证

引导用户在 Rewind 管理后台创建项目和 API Token。Token 可访问所有项目的 Agent 接口。首次配置时，请用户选择保存方式，推荐 `shared`。

| `--scope` | 保存方式 |
| --- | --- |
| `shared`（默认推荐） | 项目 ID 保存在当前项目，URL 和 Token 保存在全局供各项目共用。 |
| `local` | URL、Token 和项目 ID 都保存在当前项目。 |
| `global` | URL、Token 和默认项目 ID 都保存在全局。未设置本地项目 ID 的项目使用此默认值。 |

将 `SCOPE` 替换为选定的值。由 Agent 执行命令，通过平台的安全密钥输入接收 Token，并经安全的非交互标准输入流传给脚本。Token 必须避开普通聊天、命令和工具调用参数、终端输出及工具日志。只有平台同时支持安全接收和传输时才执行。否则向用户说明限制并停止配置，不要要求用户代为执行命令或声称配置成功。

```sh
python3 "<skill-directory>/scripts/rewind.py" --project-root ROOT configure --scope SCOPE --project PROJECT_ID --url URL --token-stdin
```

Token 缺失或失效时，按同样的安全输入流程设置或更换。

## 写入后

配置写入成功后，继续用户原先请求的操作。实际 API 操作成功后才报告配置已验证。

请勿读取、输出、提交、分享或备份配置文件。脚本会为项目配置添加 Git 忽略规则，提醒用户已经被 Git 跟踪的文件仍会被跟踪。
