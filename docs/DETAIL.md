# Hermann 学习团队

Hermann 是默认的 Race Engineer 对话入口。Driver 用自然语言、图片和文件描述目标、时间与真实反馈，Team 通过学习领域工具保存并推进任务—反馈循环。

Team preset 包括 Performance Engineer、Learning R&D、Independent Critic、Race Strategist 和 Learning Controller。Race Engineer 可以在后台委派专家，再把结论压缩为清晰的下一步。

学习数据由 Hermann FastAPI 和 SQLite 保存。DSH 会话、工具步骤、附件、子 Agent 和压缩记录由 DSH 自己持久化。邮件工具只写入 outbox，Worker 实际发送；`pending` 不表示送达。

此 bundle 针对 DSH `0.4.0-rc.1`。它要求运行中的 Hermann API，以及服务进程环境中的 `HERMANN_PASSWORD`。可选 `HERMANN_API_URL` 默认为 `http://127.0.0.1:8765`。
