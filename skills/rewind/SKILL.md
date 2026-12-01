---
name: rewind
description: 根据用户请求或指令，将本地文件备份到 Rewind 服务、查看版本历史或恢复指定版本。
---

# Rewind

按用户的请求或指令使用 Rewind 备份、查看历史或恢复文件。备份时机由用户请求或项目指令决定。

## 备份

1. 确定当前项目根目录并从该目录运行命令。从其他目录运行时，在子命令前加 `--project-root ROOT`。相对文件路径以命令的工作目录为准。`<skill-directory>` 是已安装的 Skill 目录。
2. 用 `python3 "<skill-directory>/scripts/rewind.py" backup FILE [FILE ...]` 备份指定文件。目录中的文件须逐个列出。需要记录备份原因时，加 `--description TEXT`。
3. 默认以项目内相对路径为 key，区分大小写。文件位于项目外或无法确定稳定的相对路径时，向用户确认 key，并用 `--key KEY` 单独备份该文件。
4. 逐项报告结果，包括成功项的版本 ID 和失败项的原因。批量备份有失败项时仍应检查标准输出中的 JSON 结果。命令没有输出 JSON 时，查看标准错误。编辑前的备份失败时，报告失败并按用户的指令决定是否继续编辑。

请勿读取、输出或备份凭证配置文件，也不要在聊天、命令参数或日志中记录凭证。

## 按需查阅

- 首次配置、配置报错或 Token 缺失或失效时，查阅[配置 Rewind](references/configuration.md)。
- 查看历史或恢复文件时，查阅[查询和恢复版本](references/versions.md)。
