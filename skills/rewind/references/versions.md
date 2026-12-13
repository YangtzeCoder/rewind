# 查询和恢复版本

## 查看历史

```sh
python3 "<skill-directory>/scripts/rewind.py" history --key KEY
```

沿用备份时的 key，保留大小写和 `/`。服务端一次返回全部版本，按版本序号降序排列，第一项是最新备份。无需翻页。按需列出 `version_id`、`created_at`（UTC）、`description` 和 `size`（字节）。

## 恢复或另存

- [ ] 用户给出版本 ID 时直接使用。指定“最新”时查询历史取第一项。无法唯一确定版本时，列出候选让用户选择。
- [ ] 确定原路径或副本路径。若目标已存在，只有用户明确确认该版本和覆盖路径后才加 `--force`。
- [ ] 执行下载。成功后报告 `version_id`、`output` 和 `size`，失败时说明原因。

```sh
python3 "<skill-directory>/scripts/rewind.py" download --version VERSION_ID --output PATH
```
