---
name: rewind
description: 使用 Rewind 备份本地文件、查询备份历史、恢复或另存历史版本，以及配置 Rewind 服务和项目。用户要求“备份这个文件”“看看之前备份了哪些版本”“把上次备份另存一份”或项目指令要求编辑前备份时使用。仅查看 Git 历史、回退提交或在本地复制文件时不触发。
---

# Rewind

从项目根目录运行 Python 3 脚本，`<skill-directory>` 指已安装的 Skill 目录。在其他目录运行时，将 `--project-root ROOT` 放在子命令前。它指定项目配置和默认 key 的根目录，输入、输出的相对路径仍以工作目录为准。

只通过脚本使用配置。不要直接读取、展示、提交或备份凭证配置文件，也不要把 Token 写入聊天、命令参数或日志。

## 备份

```sh
python3 "<skill-directory>/scripts/rewind.py" backup FILE [FILE ...]
```

1. 按用户或项目指令确定备份时机和文件范围。目录须展开为文件列表。需要记录原因时加 `--description "说明"`。
2. 默认 key 是文件解析后的项目相对路径，使用 `/` 并区分大小写，例如 `docs/Design.md`。项目外文件或相对路径不稳定时，与用户确认 key，用 `--key KEY` 单独备份该文件。
3. 即使退出码为 1，也要逐项检查标准输出的 JSON 数组。按文件报告成功项的 `data.version_id` 和失败项的 `error`。没有 JSON 时查看标准错误。编辑前备份失败时，按用户指令决定是否继续，要求备份成功后才能修改的文件先暂停编辑。

## 按需查阅

- 首次配置、更换项目或凭证、配置报错时，查阅[配置 Rewind](references/configuration.md)。
- 查询历史、恢复或另存时，查阅[查询和恢复版本](references/versions.md)。
