<div align="center">
  <img src="icon.svg" alt="Hermann logo" width="88" height="88">

  # Hermann Racing Team

  **你的 AI 学习车队。你专注实践，团队负责持续调车。**

  为 [DeepSeek Harness](https://github.com/deepseek-ai/DeepSeek-Harness) 打造的长期学习团队插件：  
  从目标到任务，从真实反馈到回测与方向调整，让每一次学习都有下文。

  [![License: MIT](https://img.shields.io/badge/License-MIT-a9c47a.svg)](LICENSE)
  [![DSH](https://img.shields.io/badge/DSH-0.3.0--rc.5%20%7C%7C%200.4.0--rc.1-20231f.svg)](https://github.com/deepseek-ai/DeepSeek-Harness)
  [![Tools](https://img.shields.io/badge/Domain%20Tools-20-20231f.svg)](#20-个领域工具)

  [核心理念](#核心理念) · [工作方式](#工作方式) · [团队阵容](#团队阵容) · [快速开始](#快速开始) · [配置](#配置)
</div>

---

## 看看 Hermann 如何工作

以下对话基于真实使用片段整理，隐去了个人信息并简化了过程，用于说明交互方式，**并非实际界面截图**。

**Driver**

> 数字图像处理、编译原理、计算机网络和数据库原理要准备期末；计网是本次重点。周一周三还要推进操作系统实验，能推多少算多少。

**Hermann**

> 我先按截止时间和优先级建立学期目标，登记现有资料，再生成第一批任务。计网优先，操作系统实验安排在周一、周三。后续会根据你的实际完成情况和反馈调整。

**Driver**

> 团队讨论时间安排。

**Hermann**

> 我会让 Race Strategist、Independent Critic、Learning R&D 和 Learning Controller 分别检查时间分配、执行风险、诊断方式和资料结构。讨论结束后，我会给你汇总结论，并保存决定、复核时间和回退方式。

**Driver**

> 今天临时有事，只保留一个十分钟的高价值任务。

**Hermann**

> 好的。我会保留当前最关键的诊断练习，调整其余任务并记录原因。减少的时间不会形成补做债务，已有回测会尽量保留。

## 核心理念

Hermann 把学习看作一场需要长期工程支持的比赛：**你是 Driver，AI 是 Team。**

你负责独立理解、实践、修正和提供真实反馈；团队负责安排任务、研究资料、理解反馈、校准计划和维护长期记录。自然语言就是操作界面，你不需要先学会一套复杂的任务管理系统。

> 团队在你看不见的地方研究、讨论、测试和调整；你在需要时出现，接受任务、认真驾驶。

- **闭环持续推进**：任务、反馈、评估、回测和计划调整彼此连接。
- **适应真实生活**：临时有事、只有十分钟、暂停或时间增加，都可以直接告诉团队。
- **尊重证据边界**：区分直接观察、解释、未知与建议；单次表现不会被夸大成长期能力。
- **重要决定可追溯**：专家讨论、方向变化、适应期、复核日期与回退路径都会归档。
- **长期记忆可检索**：需要时回到原始学习记录，让后续判断建立在真实经历上。

## 工作方式

```mermaid
flowchart LR
    A[目标与现实约束] --> B[生成具体任务]
    B --> C[Driver 独立实践]
    C --> D[提交过程与真实反馈]
    D --> E[团队分析证据]
    E --> F[安排回测与调整计划]
    F --> B
    E --> G{需要改变方向？}
    G -->|是| H[专家会议与决策归档]
    H --> B
```

### 直接说人话

```text
这两周准备数据库期末考试，工作日晚上有两小时，周末时间更多。
```

```text
今天临时有事，只保留一个十分钟的高价值任务。
```

```text
这道题我独立做了 25 分钟，第二步开始没有思路。这是我的过程和结果。
```

```text
团队讨论一下：最近练习正确率提高了，但陌生题还是不会，需要换方向吗？
```

团队会调用真实工具读取状态、保存反馈、调整任务或组织讨论，而不只给出一段建议。

## 团队阵容

日常交流由 **Race Engineer** 统一处理，把后台研究压缩成清晰的下一步。

| 角色 | 职责 |
| --- | --- |
| **Race Engineer** | 你的主要沟通入口，协调整个团队，推进任务—反馈循环 |
| **Performance Engineer** | 分析原始实践证据，区分观察、解释和未知 |
| **Learning R&D** | 设计低成本、可逆的学习探针，明确观察指标与停止条件 |
| **Independent Critic** | 独立检查替代解释、测量缺口和计划风险 |
| **Race Strategist** | 评价学习方向、时间分配、边际训练收益与复核时点 |
| **Learning Controller** | 处理复杂资料、动态计划和工具制造 |

多角色的价值来自独立分工、质疑与验证。简单调整保持轻量，重要方向改变才召集相关专家。

## 20 个领域工具

<details>
<summary><strong>学习与反馈</strong></summary>

| 工具 | 能力 |
| --- | --- |
| `hermann_now` | 获取当前学习状态、任务、反馈、回测和通知 |
| `hermann_history` | 检索原始学习经历、证据与历史评估 |
| `hermann_create_assignment` | 创建带来源和可选日程的具体任务 |
| `hermann_start_assignment` | 开始独立实践 |
| `hermann_submit_feedback` | 保存原始反馈、语义评估并安排回测 |
| `hermann_adjust_assignment` | 调整时间、内容或暂停状态，并记录原因 |
| `hermann_prepare_next` | 准备当前焦点下的下一项已核验练习 |

</details>

<details>
<summary><strong>回测、方向与协作</strong></summary>

| 工具 | 能力 |
| --- | --- |
| `hermann_begin_retest` | 开始待完成的回测 |
| `hermann_submit_retest` | 保存回测证据与评估 |
| `hermann_adjust_retest` | 调整未完成回测的时间并同步后台任务 |
| `hermann_review_direction` | 保存证据关联的阶段性方向评价 |
| `hermann_set_season` | 更新阶段目标、每周时间预算与约束 |
| `hermann_convene_team` | 创建可追溯的专家会议 |
| `hermann_record_team_decision` | 归档团队决定、适应期、复核与回退方式 |

</details>

<details>
<summary><strong>资料与通知</strong></summary>

| 工具 | 能力 |
| --- | --- |
| `hermann_library_search` | 检索已索引资料，返回出处与页码 |
| `hermann_library_register` | 以只读方式登记资料目录 |
| `hermann_library_scan` | 扫描并登记目录中的支持资源 |
| `hermann_library_extract` | 按需提取并索引限定页码范围 |
| `hermann_notify_driver` | 创建即时或定时邮件通知 |
| `hermann_cancel_notification` | 取消尚未发送的通知 |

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

插件入口和角色预设由 [`cordis.patch.yml`](cordis.patch.yml) 注册。安装完成后，在 DSH 中选择 **Hermann**，直接描述你的学习目标、现实约束和可用时间。

### 后端接口

本仓库包含 DSH 插件，运行时需要 Hermann API 提供以下接口：

```text
/api/login
/api/team/*
/api/meetings/*
/api/library/*
```

具体请求路径与参数定义见 [`index.js`](index.js)。

## 配置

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

建议使用环境变量提供密码。真实配置、学习数据库与个人资料均不应提交到仓库。

## 数据与隐私

学习记录由你自己的 Hermann 后端和 DSH 保存。插件通过本地或你指定的 API 获取状态，密码仅用于登录，不会写入工具输出。

公开提交 Issue、讨论或贡献示例时，请移除真实学习记录、邮件内容和其他个人信息。

## 项目结构

```text
hermann-learning-dsh/
├── index.js            # API 客户端与 20 个领域工具
├── cordis.patch.yml    # 六个角色及 DSH 能力配置
├── locale/             # 中英文插件信息
├── docs/               # 插件详细说明
└── icon.svg            # Hermann 图标
```

## 贡献

欢迎提交 Issue 和 Pull Request。优先说明真实使用场景、复现步骤与期望行为；涉及学习流程的变化时，也请说明如何观察效果、何时停止以及如何回退。

## 许可证

基于 [MIT License](LICENSE) 开源。
