# CEO AI

[English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh-CN.md)

**测试通过了。可以合并吗？**

CEO AI 是一款适用于 **Codex、Claude Code 和 Cursor** 的免费开源插件。
插件在改代码前提出检查项。合并前，你能看到哪些检查通过了、哪里出了问题、还有什么没测。

*同一个请求，两种可能的回复*

> “加快 GET /projects 的响应，保持 API 行为不变。”

| 不使用 CEO AI | 使用 CEO AI |
| --- | --- |
| 已添加缓存。测试通过，PR 可以合并。 | ✓ 重复请求更快了。<br>✗ 项目改名后仍返回旧名称。<br>? 尚未进行负载测试。<br>**建议暂缓合并。** |

## 快速开始

1. **[安装](https://bearatol.github.io/ceo-ai/zh/#install)或[更新](https://bearatol.github.io/ceo-ai/zh/#update) CEO AI。**选择应用，复制请求并发送到项目对话中。
2. **开启新对话。** 插件方式在 Codex 中选择 `ceo-ai:ceo-ai`，在 Claude Code 中输入 `/ceo-ai:ceo-ai`。项目安装或 APM 方式在 Codex 中用 `$ceo-ai`，在 Claude Code 和 Cursor 中用 `/ceo-ai`。
3. **试着问**“我想给 GET /projects 加缓存。请列出合并前的三项检查，只给计划。”

**回复示例** — 对比启用缓存前后的响应时间，检查项目改名后是否返回新名称，并测量高负载时的延迟。

### Codex 如何修复手机菜单

本站旧版在屏幕宽度不超过 520 像素时会隐藏两个菜单链接。我们把相同的 CSS 交给 Codex，要求恢复链接并保持页头紧凑。

| 指标 | Codex | Codex 加 CEO AI |
| --- | ---: | ---: |
| 通过检查 | 3 / 3 | 3 / 3 |
| 耗时 | 13.81 秒 | 11.96 秒 |
| Token 用量 | 26,269 | 31,854 |

**六份修改都通过了三种语言、11 种屏幕宽度的检查。单用 Codex 就能解决这个问题。** 加入 CEO AI 指令后，token 用量中位数增加了 21.3%。这一组的响应时间为 11.87 至 16.88 秒。每组只有三次，尚无法判断哪种方式更快。

耗时和 token 用量均为单次运行的中位数。我们直接提供 CEO AI 0.12.0 指令，每次只测一次回复，关闭工具。
[查看六次实测、截图和方法](tests/scenarios/navigation-results.md#简体中文)

### 还能请 CEO AI 做什么

| 开发问题 | CEO AI 如何协助 |
| --- | --- |
| 加一个功能却要重写整个服务 | 限定首个 PR 的范围，约定验收条件。 |
| 测试只在 CI 中失败 | 对比日志，提出本地复现步骤。 |
| 重构可能破坏 API 兼容性 | 用相同输入比较新旧版本的响应。 |
| 不知道审查 PR 时该看什么 | 列出受影响的流程和缺失的测试。 |
| 缓存可能返回其他用户的数据 | 审查代码中的权限检查位置。 |
| 不确定能否发布 | 分清通过项、失败项和缺失的证据。 |
| 重复检查消耗令牌 | 复用仍然有效的结果，保留必要的检查。 |

[查看示例](https://bearatol.github.io/ceo-ai/zh/#conversation) · [安装方式](INSTALL.md)

### 我可以直接让 AI 自查，为什么还要装插件？

你可以自己写检查清单。使用 CEO AI 时，只要描述任务，CEO 就会提出检查项，提醒你容易遗漏的细节。你可以修改清单，最后按相同的条目查看哪些地方还需要你处理，省去每次重写长指令的麻烦。

### 怎样控制 token 用量？

CEO 根据任务难度和风险分配预算，复用仍然有效的检查结果，用到预计预算的 80% 左右时重新评估剩余工作。
强制审查会保留。若下一步可能超出你设定的硬性上限，相关工作会暂停。

在 Codex 的三项任务中，0.12.0 版 CEO 指令比 0.11.0 版**合计少用 6.3% 的 token**（从 53,213 降至 49,863）。
每个版本每项任务回答一次，关闭工具。两版均通过相同检查。实际节省量因任务而异，费用取决于你的模型套餐。
[实测数据和复现步骤](tests/scenarios/token-budget-results.md) · [六段示例对话](docs/DIALOGUE.zh-CN.md)

## 先确定如何验收

CEO 会在开始工作前自动调用 **[Evals](docs/EVALS.md#简体中文)**，
无需手动开启。CEO 会列出检查级别、选择理由和带编号的检查项。
**Quick** 用一行说明后直接继续。**Standard** 和 **Deep** 会等您确认计划和检查项后再执行。
您可以按编号修改检查项，最终报告会按相同编号列出结果和证据。

如果只需要检查计划，在插件中选择 `ceo-ai:evals`，或在 APM 中选择 `ceo-ai-evals`。

> 请为 CSV 导出制定检查计划。从 100 笔订单中筛选出 12 笔后，文件中应只有这 12 笔，
> 每笔只出现一次。请说明要比对哪些内容。不要做任何修改。

## 索引时进行安全检查

CEO AI 在索引时本地检查选定的技能和代理，不执行其中的内容。内置扫描器需要
macOS、Linux 或原生 Windows（本地固定 NTFS 磁盘）上的 Python 3.10+，不需要 Docker，也不调用 LLM 或 API。
报告分别显示风险信号、未检查部分及未验证的信任状态。没有发现问题并不证明安全。

**[第一次扫描：安装 → “检查我的技能” → 理解结果](docs/QUICKSTART.zh-CN.md)。**
Windows 扫描拒绝网络驱动器、重解析点和包别名。参见 [Windows 范围与命令](docs/SECURITY_SCANNING.md#windows)。

## 审查应用或系统

在同一插件中选择 **`ceo-ai:security`**，可审查代码、网站、API、移动应用、配置、
基础设施、AI 系统和技能包，并在明确授权的范围内进行渗透测试。
它使用宿主模型及可用工具，常规审查不要求 Docker。主动测试前，代理说明目标、
目的、具体操作、风险、更安全的选项、限额、停止及恢复方案，再取得知情同意。
报告说明哪些检查无法执行，以及哪些部分仍未验证。任何报告都不能保证完全安全。
[安全审查流程与限制](docs/SECURITY_SCANNING.md)。

### 可选技能包扫描

仅针对技能包，可选 SkillSpector 适配器需要单独准备 Docker 和已审查镜像。
复制 [ARM64 Docker 指南](docs/DOCKER_SCAN.zh-CN.md)中的请求，代理会检查兼容性、
说明准备步骤并运行冒烟测试。这些扫描器要求不适用于常规 Security 审查。

## 保留有用的经验

使用 **`ceo-ai:writer`** 撰写 PR 描述、升级指南或发布说明。它会沿用你的写作风格，只有你同意后才会保存偏好。[使用 Writer 和管理偏好](docs/WRITER.md)。

提出新方案前，CEO AI 会检查现有组件和适用实践，比较方案并说明选择。
获得同意后，它可以保存项目经验、设计模板，以及单独获批的跨项目偏好。
记忆默认关闭，每次保存都会告知你。可以用自然语言查看、修改、删除或关闭记忆。
[记忆与模板](docs/MEMORY.md#简体中文)。

## 调试代码与检查用户流程

原生插件还包含 **`ceo-ai:debugger`**：复现问题、验证可能的原因并检查小范围修复，
或在明确的范围内重构并保持已测试的行为。[Debugger 指南（英俄文）](docs/DEBUGGER.md)。

**`ceo-ai:user-review`** 从疲惫的新手和指定专业人士的角度检查流程。
它把专业知识与注意力、疲劳和动机分别考虑，指出具体障碍及可能离开的环节，
提出修改建议并说明取舍。这些是模拟产生的假设，不是用户研究或转化率预测。
[User Review 指南（英俄文）](docs/USER_REVIEW.md)。

视频剪辑由独立插件 [Video Editor AI](https://bearatol.github.io/video-editor-ai/) 提供。

同一用户配置下的**所有项目**只需通过 [Microsoft APM](docs/APM.md#简体中文) 加 `--global` 安装一次。
0.12.0 版插件和 APM 包均含六项技能，请先核对所选版本。
Python 项目安装器只提供 CEO，仍可在对话中列出基本检查项。

## 开始使用

在 **Codex、Claude Code 或 Cursor** 中打开项目，向助手发送：

```text
请按照以下说明，为我的 AI 应用安装 CEO AI。
先检查已有安装；应用支持插件时，请使用插件方式。
请先说明安装范围，并保留当前项目和本地修改。
https://github.com/bearatol/ceo-ai/blob/main/INSTALL.md
```

除非你指定版本，否则助手会选择最新的稳定发布版本。

Codex 和 Claude Code 可以使用插件管理器。Cursor 可使用 APM 或项目安装程序，
该程序也适用于 Windows、macOS 和 Linux 上的 Codex 与 Claude Code。
插件管理器会在项目外保存部分设置。你无需手动创建目录或复制文件。

安装后开启新会话。插件方式：在 Codex 中选择 **`ceo-ai:ceo-ai`**，
在 Claude Code 中调用 **`/ceo-ai:ceo-ai`**。
项目安装方式：Codex 使用 **`$ceo-ai`**，Claude Code 和 Cursor 使用 **`/ceo-ai`**。

[插件安装、更新与迁移](docs/PLUGINS.md#简体中文) ·
[Microsoft APM](docs/APM.md#简体中文)

### 单独安装技能

使用 Node.js 22.20 或更高版本时，可以通过
[Skills CLI](https://github.com/vercel-labs/skills/blob/main/README.md) 选择单个技能：

```sh
npx skills add bearatol/ceo-ai
```

[skills.sh 上的 CEO AI](https://skills.sh/bearatol/ceo-ai) ·
[SkillsMP 搜索](https://skillsmp.com/search?q=bearatol%2Fceo-ai&sortBy=stars)。
已请求 SkillsMP 索引收录，尚未确认已收录。

按照提示选择技能、目标智能体和安装范围。替换已有安装前，请保留本地修改。
此方式安装的是技能，不是原生插件。
[目录收录状态与推广指南（英文）](docs/DISTRIBUTION.md)。

## 可以这样问

> 给 GET /projects 添加分页，先说明如何兼容旧版客户端。

> 将这个 PR 与主分支进行对比，找出测试没有覆盖的行为变化。

> 为这次迁移编写回滚方案，先不要执行任何操作。

先说明你想得到什么结果。如果有期限、预算或其他限制，也一起告诉它。
不必提前准备一份很长的需求文档。

## 简短示例

以下是说明用的对话，不是实际运行记录，也不是模型评测结果：

> **你：** 服务太慢了，我们从头重写吧。
>
> **CEO：** 具体是哪一部分慢？已经测量过什么？重写可能成本很高，却没有解决原因。
>
> **你：** 生成报表很慢，其他部分都正常。
>
> **CEO：** 先选一份报表，测量耗时，找出最慢的步骤，再验证一个有针对性的修改。
> 根据结果判断是否需要重写整个服务。

讨论的结果是一个明确的下一步，以及判断它是否有效的方法。
如果需要修改代码，CEO 可以继续协助执行计划并检查结果。

## 兼容性与验证情况

| 安装方式 | 已验证 | 尚未验证 |
| --- | --- | --- |
| 旧版仅含核心技能的 Codex / Claude Code 插件 | macOS 上的安装、更新、卸载和技能发现 | 从已安装的插件调用新版技能、Windows/Linux 原生管理器 |
| 项目安装程序，三种应用 | Windows、Linux 和 macOS CI 中的文件生命周期 | 应用内技能调用 |
| APM 0.35.0 / CEO AI 0.10.6 | macOS 上的五项技能，项目级及用户级安装 | GitHub 下载及应用内调用 |

旧版仅含核心技能的插件使用 Codex CLI 0.147.0 和 Claude Code 2.1.232 检查。
Codex CLI 0.180.0 在本地插件目录和放入 APM 技能文件的测试项目中都发现了六项技能。
[验证结果与限制](docs/PLUGINS.md#验证范围) ·
[自动检查](https://github.com/bearatol/ceo-ai/actions/workflows/checks.yml)。

## 它如何协助你

- **讨论选择。** 询问可能改变决策的信息，解释反对理由，并在新证据出现时修正自己的建议。
- **安排工作。** 把大任务拆成清楚的步骤。如果应用支持其他 AI 助手，可以让一个负责实现，另一个检查结果。
- **检查具体问题。** 对代码，运行测试并核对需求；对文字，检查是否清楚、有无矛盾或缺乏依据的说法；
  对计划，检查遗漏步骤、依赖关系，以及选错方案后如何补救。
- **征求第二意见。** 在作出失败代价较高的决定前，请另一个 AI 助手寻找方案中的薄弱之处。
  审查在应用内进行，不会联系任何真人。

简单问题不应变成一次团队会议。如果无法启动其他 AI 助手，CEO 应明确说明，
不能把自己再检查一遍说成独立审查。

**[网站](https://bearatol.github.io/ceo-ai/zh/) · [开发示例](https://bearatol.github.io/ceo-ai/zh/#cases) · [安全](https://bearatol.github.io/ceo-ai/zh/#security) · [安装](https://bearatol.github.io/ceo-ai/zh/#install) · [帮助](https://bearatol.github.io/ceo-ai/zh/#help)**

## 帮助与项目更新

如果安装停止或找不到技能，请先查看[安装帮助](docs/HELP.zh-CN.md)。
也可以[报告问题](https://github.com/bearatol/ceo-ai/issues/new/choose)。
更多信息：[更新与迁移记录（英文）](CHANGELOG.md)、[发布版本](https://github.com/bearatol/ceo-ai/releases)、
[贡献指南（英文）](CONTRIBUTING.md)和[私密漏洞报告（英文说明）](SECURITY.md)。

## 更新或卸载

请让助手用原来的安装方式更新或卸载 CEO AI，并提供[说明](INSTALL.md)。
删除 Codex 用户级插件会影响所有使用它的项目。删除项目技能也会影响共用该目录的 Cursor。
操作前必须保留本地修改。

CEO AI 使用你现有的模型和工具。AI 的回答需要核实，第二意见也可能出错。
CEO 不会获得额外权限，也不能替代项目要求的安全审查。

[开发与验证](docs/DEVELOPMENT.md) · [推广与目录状态](docs/DISTRIBUTION.md) ·
[CEO 工作流程](docs/CEO_GUIDE.md) · [MIT 许可证](LICENSE)

## 作者

[![skills.sh 上的 CEO AI](https://skills.sh/b/bearatol/ceo-ai)](https://skills.sh/bearatol/ceo-ai)

[Telegram @bearatol](https://t.me/bearatol) · [LinkedIn](https://www.linkedin.com/in/mikhail-diesperov/)
