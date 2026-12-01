# 查询和恢复版本

从项目根目录运行以下命令。从其他目录执行时，在子命令前加 `--project-root ROOT`。相对输出路径以命令的工作目录为准。

## 查看历史

```sh
python3 "<skill-directory>/scripts/rewind.py" history --key KEY
```

使用备份时的 key，保持大小写一致。报告版本 ID、时间、描述和大小。第一页的第一条是最新版本，按需加 `--page N` 获取后续页面。

## 恢复或另存

确认用户要恢复的版本。版本不明确时，先查询历史并请用户选择。

```sh
python3 "<skill-directory>/scripts/rewind.py" download --version VERSION_ID --output PATH
```

`PATH` 可指定原路径或副本路径。如果目标文件已存在，先向用户说明选定的版本和路径，取得确认后才加 `--force`。根据脚本的退出状态和输出报告恢复结果，下载失败时说明原因。
