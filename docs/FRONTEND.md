# 前端开发约定

本文档仅记录修改前端代码时的显式约定。具体页面结构、路由和状态流转均以 `frontend/src/` 当前代码为准。

## API 与类型约定

- API 调用集中放在 `frontend/src/api/`，共享响应类型放在 `frontend/src/api/types.ts`。
- **类型独立性**：语义或接口契约不同的 API 类型即使字段相同，也必须独立声明；不要通过 `extends`、`Pick` 或 `Omit` 从另一 API 类型派生。仅真正通用的结构（如分页参数）可组合复用。

## 组织与验证

- 页面、路由认证守卫和状态管理遵循现有 Vue Router、Pinia 与 Element Plus 用法，不随意引入额外状态或 UI 方案。
- 改动后按需运行 `npm run type-check`、`npm run lint` 或 `npm run build`（详见 [开发指南](DEVELOPMENT.md)）。
