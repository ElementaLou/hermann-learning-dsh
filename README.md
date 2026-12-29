<div align="center">
  <img src="icon.svg" alt="Hermann logo" width="80" height="80">

  # Hermann Racing Team

  **把目标、资料和真实进展，交给一支持续工作的 AI 学习团队。**

  Hermann 是运行在 [DeepSeek Harness](https://github.com/deepseek-ai/DeepSeek-Harness) 中的学习团队插件。  
  你用自然语言交流，团队读资料、定计划、跟进实践，并在新证据出现时调整下一步。

  [![License: MIT](https://img.shields.io/badge/License-MIT-a9c47a.svg)](LICENSE)
  [![DSH](https://img.shields.io/badge/DSH-0.3.0--rc.5%20%7C%7C%200.4.0--rc.1-20231f.svg)](https://github.com/deepseek-ai/DeepSeek-Harness)

  [真实对话](#真实对话) · [实际使用方式](#实际使用方式) · [团队如何协作](#团队如何协作) · [快速开始](#快速开始)
</div>

---

## 真实对话

以下切片来自一段真实备考会话，按 DSH 的聊天样式重绘。省略了逐年题目表、工具过程和内部文件链接，保留关键问答与判断过程。

### 从“看不了图片”，到发现原定复习规则遗漏了重要证据

<img src="docs/assets/past-papers-evidence.svg" alt="Hermann 识读图片试卷并根据证据提出计划修正" width="100%">

### 不凭经验猜重点，翻完五份试卷再决定怎么复习实验

<img src="docs/assets/experiment-analysis.svg" alt="Hermann 分析往年卷中的实验考法并调整复习重点" width="100%">

这里展示的是一次具体使用，不是对每场学习效果的承诺。Hermann 的价值在于让计划持续接受真实资料、实践进展和新信息的检验。

## 实际使用方式

这段备考会话里，Driver 没有维护任务看板，也没有把要求拆成一串精确指令。他不断带来新的现实情况：

- 上传教材、提纲、实验讲义和往年卷；
- 说明考试安排、当前进度和每天可用时间；
- 修正“当前学到运输层”这类不准确的自我报告；
- 补充老师最新明确的考试范围；
- 追问计划依据，或直接要求团队讨论时间安排。

团队则持续完成后台工作：

1. **读懂材料**：登记资料、提取文档、识读图片卷，对齐教材与考试提纲的章节结构。
2. **形成判断**：交叉核对考试范围、往年题和当前进度，指出资料缺口与冲突证据。
3. **交付具体作业**：把计划落实到章节、页码、题目、时间和需要提交的结果。
4. **随反馈更新**：进度或要求变化时，同步修改作业、后续路径和邮件计划。
5. **保留下一次连接**：完成后只需告诉团队停在哪一页、错了几题，下一轮从这里继续。

> 日常交互很轻：说人话、发资料、报告真实进展。资料研究、计划维护和角色协调发生在后台。

## 适合怎样的学习

Hermann 面向需要持续推进、资料较多、计划会变化的学习过程，例如：

- 多科考试与阶段性复习；
- 编程、实验和项目实践；
- 阅读、研究与长期技能训练。

你仍然负责独立理解、实践和修正。团队负责让实践有明确的下一步，让反馈能够影响后续安排。

## 团队如何协作

日常对话由 **Race Engineer** 统一处理。需要时，其他角色独立研究，再把结果汇集成一个决定。

| 角色 | 在团队中的工作 |
| --- | --- |
| **Race Engineer** | 理解你的要求，读取当前状态，协调团队并交付下一步 |
| **Performance Engineer** | 分析原始实践证据，区分观察、解释和未知 |
| **Learning R&D** | 设计低成本、可逆的诊断与后续练习 |
| **Independent Critic** | 检查替代解释、计划风险和测量缺口 |
| **Race Strategist** | 评价方向、时间分配、边际训练收益与复核时点 |
| **Learning Controller** | 研究复杂资料、维护动态计划、制造所需工具 |

简单调整直接完成；重要方向变化才召集相关专家。会议决定、适应期、复核时间和回退方式可以归档，原始学习记录也能在后续检索。

## 插件提供什么

插件将 DSH 的对话、文件、命令、子 Agent 和定时任务能力，连接到 Hermann 的学习领域 API。

- **状态与历史**：当前焦点、任务、反馈、回测、通知和原始学习经历；
- **实践闭环**：创建、开始、调整任务，保存反馈，安排并记录回测；
- **方向与决策**：阶段目标、方向评价、专家会议和团队决定；
- **学习资料**：只读登记、扫描、检索和按页提取；
- **主动通知**：即时或定时邮件。

<details>
<summary><strong>查看全部 20 个领域工具</strong></summary>

| 分类 | 工具 |
| --- | --- |
| 状态与任务 | `hermann_now`、`hermann_history`、`hermann_create_assignment`、`hermann_start_assignment`、`hermann_adjust_assignment`、`hermann_prepare_next` |
| 反馈与回测 | `hermann_submit_feedback`、`hermann_begin_retest`、`hermann_submit_retest`、`hermann_adjust_retest` |
| 方向与协作 | `hermann_set_season`、`hermann_review_direction`、`hermann_convene_team`、`hermann_record_team_decision` |
| 资料 | `hermann_library_search`、`hermann_library_register`、`hermann_library_scan`、`hermann_library_extract` |
| 通知 | `hermann_notify_driver`、`hermann_cancel_notification` |

</details>

## 快速开始

### 环境要求

- DSH `0.3.0-rc.5` 或 `0.4.0-rc.1`
- 支持全局 `fetch` 与 `AbortSignal.timeout` 的 Node.js
- 正在运行、且与插件 API 兼容的 Hermann 后端

### 安装插件

```bash
git clone https://github.com/ElementaLou/hermann-learning-dsh.git
```

将本仓库作为 DSH bundle 安装，并在配置中启用：

```text
@hermann/learning-team
```

[`cordis.patch.yml`](cordis.patch.yml) 注册插件与角色预设。安装完成后，在 DSH 中选择 **Hermann**，从目标、现实约束和手头资料开始。

### 配置

插件按以下顺序读取连接配置：

1. `HERMANN_API_URL`：API 地址，默认 `http://127.0.0.1:8765`
2. `HERMANN_PASSWORD`：API 登录密码
3. `HERMANN_CONFIG`：可选的 JSON 配置文件路径
4. `~/.hermann/local.config.json`：默认本地配置文件

```json
{
  "api_port": 8765,
  "hermann_password": "replace-with-your-password"
}
```

后端需要提供 `/api/login`、`/api/team/*`、`/api/meetings/*` 和 `/api/library/*` 接口。具体定义见 [`index.js`](index.js)。

## 数据与隐私

学习记录由你自己的 Hermann 后端和 DSH 保存，密码仅用于 API 登录。本仓库不包含学习数据库或真实个人资料；对话展示图已经省略无关上下文和内部标识。

公开提交 Issue 或贡献示例时，请移除真实学习记录、邮件内容和其他个人信息。

## 项目结构与贡献

```text
hermann-learning-dsh/
├── index.js            # API 客户端与领域工具
├── cordis.patch.yml    # 六个角色及 DSH 能力配置
├── locale/             # 中英文插件信息
├── docs/               # 说明与对话展示图
└── icon.svg
```

欢迎提交 Issue 和 Pull Request。请优先提供真实使用场景、复现步骤和期望行为；涉及学习流程的变化时，也说明如何观察效果、何时停止以及如何回退。

## 许可证

基于 [MIT License](LICENSE) 开源。
