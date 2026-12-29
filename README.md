# Hermann Learning Team for DSH

Hermann 学习团队的 DeepSeek Harness（DSH）插件，提供学习状态、任务、反馈、回测、计划、方向评价、资料检索与邮件通知工具，以及六个协作角色预设。

## 功能

- 读取当前学习焦点、任务、反馈和通知
- 创建、开始、调整学习任务并保存反馈
- 安排回测和阶段性方向评价
- 召集专家讨论并归档决策
- 检索、登记和提取学习资料
- 发送即时或定时邮件通知
- 提供 Race Engineer、Performance Engineer、Learning R&D、Independent Critic、Race Strategist 和 Learning Controller 六种角色

## 环境要求

- DSH `0.3.0-rc.5` 或 `0.4.0-rc.1`
- 与插件 API 兼容且正在运行的 Hermann 后端
- Node.js 支持全局 `fetch` 和 `AbortSignal.timeout`

## 配置

插件按以下优先级读取连接配置：

1. `HERMANN_API_URL`：Hermann API 地址，默认为 `http://127.0.0.1:8765`
2. `HERMANN_PASSWORD`：API 登录密码
3. `HERMANN_CONFIG`：可选的本地 JSON 配置文件路径
4. 默认配置文件：`~/.hermann/local.config.json`

配置文件示例：

```json
{
  "api_port": 8765,
  "hermann_password": "replace-with-your-password"
}
```

密码仅用于 API 登录，不会写入插件输出。建议使用环境变量，不要提交真实配置文件。

## 安装

将本仓库作为 DSH bundle 安装，并在 DSH 配置中启用 `@hermann/learning-team`。插件的 bundle patch 位于 `cordis.patch.yml`，会注册领域工具及角色预设。

后端必须实现 `index.js` 中调用的 `/api/login`、`/api/team/*`、`/api/meetings/*` 和 `/api/library/*` 接口。

## 隐私

学习记录、邮件内容和其他个人数据由用户自己的 Hermann 后端及 DSH 保存。本仓库不包含学习数据库、个人资料、账号信息或通知服务配置。公开问题或贡献示例时，请先移除真实学习记录和个人信息。

## 许可证

[MIT](LICENSE)
