<div align="center">
  <img src="icon.svg" alt="Hermann logo" width="80" height="80">

  # Hermann Racing Team

  **假设你是车手（Driver），而你的比赛工程师（Race Engineer）和背后的车队（Team）是dsh——一个AI学习计划插件**

  （该readme含人量很高，请放心食用😊）


  [![License: MIT](https://img.shields.io/badge/License-MIT-a9c47a.svg)](LICENSE)
  [![DSH](https://img.shields.io/badge/DSH-0.3.0--rc.5%20%7C%7C%200.4.0--rc.1-20231f.svg)](https://github.com/deepseek-ai/DeepSeek-Harness)

  [对话示例](#对话示例) · [用来做什么的](#用来做什么的) · [团队如何协作](#团队如何协作（AI GENERATED CONTENT）) · [快速开始](#快速开始（AI GENERATED CONTENT）)
</div>

---

注：作者用kimi做的vibe coding，目的是做完自己期末备考/考研使用，因此作者必然会将它打磨到至少自己觉得好用的地步（截至发布时作者觉得好用，请放心食用😀），但可能会考虑不到更广泛的使用需求，如有不足请多包涵。

**本插件丢给ai安装就好，这个作者验证可行，感谢您的使用**！😊

## 对话示例

以下切片来自一段新鲜的备考时对话（作者和dsh的实际交互👇）。


<img src="docs/assets/past-papers-evidence.svg" alt="Hermann 识读图片试卷并根据证据提出计划修正" width="100%">


<img src="docs/assets/experiment-analysis.svg" alt="Hermann 分析往年卷中的实验考法并调整复习重点" width="100%">



## 用来做什么的

它会为你**安排每日作业**和**制定并修缮短期/长期计划**，你也可以喂它学习资料比如往年题和教材pdf等等，它会存下来的。你负责**参与计划研发**、将团队给出的方案**full push**、并持续给工程师**高质量反馈**；团队负责评估、修改方案。**团队不会主动介入你的具体学习内容**——比如它不会教你泰勒展开怎么写，以及它不会主动关心你是不是今天不开心——同样地，你今天状态不好也不需要向团队给出理由并请假balabala。（默认大家都是i人，做好自己的分内事就好啦😀）

## 团队如何协作（AI GENERATED CONTENT）

日常对话由 **Race Engineer**（dsh里和你对话的） 统一处理。需要时，其他角色（以子智能体的形式实现，subagent）独立研究，再把结果汇集成一个决定。

| 角色 | 在团队中的工作 |
| --- | --- |
| **Race Engineer** | 理解你的要求，读取当前状态，协调团队并交付下一步 |
| **Performance Engineer** | 分析原始实践证据，区分观察、解释和未知 |
| **Learning R&D** | 设计低成本、可逆的诊断与后续练习 |
| **Independent Critic** | 检查替代解释、计划风险和测量缺口 |
| **Race Strategist** | 评价方向、时间分配、边际训练收益与复核时点 |
| **Learning Controller** | 研究复杂资料、维护动态计划、制造所需工具 |

简单调整直接完成；重要方向变化才召集相关专家。会议决定、适应期、复核时间和回退方式可以归档，原始学习记录也能在后续检索。

## 插件做了什么（AI GENERATED CONTENT）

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

## 快速开始（AI GENERATED CONTENT，作者没有亲手核查其正确性，也可以通过ai安装呀😊）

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
