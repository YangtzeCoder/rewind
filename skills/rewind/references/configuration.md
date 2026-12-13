# 配置 Rewind

项目配置位于项目根目录的 `.rewind/config.json`，全局配置位于 `~/.rewind/config.json`。项目配置按字段优先，缺失字段从全局配置继承。本地配置文件存在但内容无效时，报告配置错误，不要回退到全局配置。

## 仅补项目 ID

脚本只报告缺少 `project_id` 时，只补当前项目 ID。用户要切换项目并沿用现有 URL 和 Token 时也用此命令。ID 未知时只询问 ID，省略 `--scope`、`--url` 和 `--token-stdin`。

```sh
python3 "<skill-directory>/scripts/rewind.py" --project-root ROOT configure --project PROJECT_ID
```

## 首次配置或更换凭证

引导用户在 Rewind 管理后台创建项目和 API Token。Token 可访问所有项目的 Agent 接口。首次配置时，请用户选择保存方式，推荐 `shared`。

| `--scope` | 保存方式 |
| --- | --- |
| `shared`（推荐） | 项目配置仅保留项目 ID，全局配置仅保留 URL 和 Token。会清除原有全局默认项目 ID。 |
| `local` | URL、Token 和项目 ID 都保存在当前项目。 |
| `global` | URL、Token 和默认项目 ID 都保存在全局。未设置本地项目 ID 的项目使用此默认值。 |

显式传入选定的 `--scope`，带 URL 时省略它会写入 `local`。仅在平台能通过安全密钥输入接收 Token，并经安全的非交互标准输入传给脚本时执行。不得经由工具参数、终端输出或工具日志传递 Token。若平台不支持，说明限制并停止配置，不要求用户代执行。

```sh
python3 "<skill-directory>/scripts/rewind.py" --project-root ROOT configure --scope SCOPE --project PROJECT_ID --url URL --token-stdin
```

## 写入后

配置写入成功后，继续用户原先请求的操作。实际 API 操作成功后才报告配置已验证。

写入项目配置时，脚本会添加 Git 忽略规则。提醒用户已被 Git 跟踪的文件仍会被跟踪。
