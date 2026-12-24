# CEO AI plugin

Fictional skill demonstrations in [English](DIALOGUE.md) | [Русский](DIALOGUE.ru.md) | [简体中文](DIALOGUE.zh-CN.md).

[English](#english) · [Русский](#русский) · [简体中文](#简体中文)

## English

The stable v0.10.6 native plugin `ceo-ai` contains five skills. This unreleased
checkout adds a sixth, Evals. Check the selected release's contents before
installing it in Codex or Claude Code.

| Skill | Use it for | Requirements |
| --- | --- | --- |
| `ceo-ai:ceo-ai` | Discuss decisions, coordinate work and list local skills and agents | Authorized read-only file access for inventory |
| `ceo-ai:writer` | Draft and edit in your voice | Uses preferences provided in the current conversation |
| `ceo-ai:security` | Audit applications, infrastructure, AI systems and skills; bounded pentests with explicit consent | Host model and authorized tools; Docker only for optional SkillSpector skill-package scanning |
| `ceo-ai:debugger` | Reproduce and fix bugs; refactor while preserving tested behavior | Host access to the relevant code and checks; no bundled runtime |
| `ceo-ai:user-review` | Review a flow as a tired novice and a chosen professional | Authorized access to the material; no bundled runtime |
| `ceo-ai:evals` | Define checks before starting work | Host model and existing permissions |

In this checkout CEO automatically uses [Evals](EVALS.md#english) before
doing or delegating work. Select it directly for a check plan alone.

In Claude Code, prefix the skill name with `/`. Load a skill when its task is
needed. Installation does not run a scan or install Docker.
The plugin registers no agents, hooks, MCP servers or extra permissions.
It uses your AI app; no CEO AI account or separate API key is needed.

### Install yourself

In a Claude Code conversation, run separately:

```text
/plugin marketplace add bearatol/ceo-ai
/plugin install ceo-ai@ceo-ai-plugins
```

Choose project scope when prompted. Terminal equivalent, from your project:

```text
claude plugin marketplace add bearatol/ceo-ai
claude plugin install ceo-ai@ceo-ai-plugins --scope project
```

For Codex CLI versions with the `plugin` command:

```text
codex plugin marketplace add bearatol/ceo-ai --ref main
codex plugin add ceo-ai@ceo-ai-plugins
```

Use a reviewed snapshot following [INSTALL.md](../INSTALL.md). Older releases may have fewer skills. Check the
selected snapshot rather than assuming a version label proves its contents.
Restart the conversation and select the relevant skill. Native managers use
user-level catalog/cache state, even when Claude enables a plugin for one project.

Cursor and strictly project-only installs keep using the project installer or
[APM](APM.md#english). The Python installer provides CEO alone. In this
checkout CEO can outline basic checks in chat without the separate skill.
Check the selected APM release for the skills you need.
CEO AI is distributed through this repository's catalog, not the
official OpenAI or Anthropic directories.

### Security

Select `ceo-ai:security` for a scoped audit or an explicitly authorized, bounded
penetration test. It reviews code, websites, APIs, mobile apps, configuration,
infrastructure, AI systems and skill packages with the host model and available
tools. It first
clarifies ownership, targets and evidence. Before active tests it explains the
purpose, exact actions, possible harm, safer option, limits and stop/recovery
plan, then asks for informed consent. Reuse unchanged approval; seek new consent
for new targets or risks. Host permissions and policy always apply. The report
lists checks that could not run and what remains unverified. It never guarantees
complete security.
[Workflow, methods and reports](SECURITY_SCANNING.md).

Ordinary audits use the host model and its authorized tools. The native plugin
contains no runnable scripts. On request, the CEO skill can list [local skill
and agent metadata](../plugins/ceo-ai/skills/ceo-ai/references/skills/inventory.md)
through the host's authorized read-only file tools.
The SkillSpector adapter is a separate tool in the source repository.

### Writer

Select `ceo-ai:writer`. Start with: "Turn these notes into a post in my voice.
Keep the useful details and don't make it sound like an ad."
Style instructions and feedback apply within the current conversation.

### Debugger and User Review

Select `ceo-ai:debugger` for a reproducible bug or a bounded refactor. It tests
hypotheses, checks the smallest fix and reports regression evidence. Refactoring
keeps the specified behavior intact. [Examples and limits](DEBUGGER.md#english).

Select `ceo-ai:user-review` to inspect a task from a tired novice's perspective
and a professional role you choose, such as marketing, sales, business, legal or
engineering. Expertise is separate from attention, fatigue and motivation.
The report links possible friction and exit points to evidence, proposes fixes
and explains tradeoffs. It is a synthetic review, not real user research,
a conversion forecast or legal certification. [Examples and limits](USER_REVIEW.md#english).

### Video Editor

Video editing moved to [Video Editor AI](https://bearatol.github.io/video-editor-ai/).

### Update or remove

Claude Code:

```text
claude plugin marketplace update ceo-ai-plugins
claude plugin update ceo-ai@ceo-ai-plugins --scope project
```

Codex, for a Git-backed catalog:

```text
codex plugin marketplace upgrade ceo-ai-plugins
codex plugin add ceo-ai@ceo-ai-plugins
```

For a local catalog, keep using its reviewed local source and `plugin add`;
Git-only upgrade does not apply. Restart after updating. Use the same manager
and scope to uninstall `ceo-ai@ceo-ai-plugins`.

If you previously installed the separate plugin `ceo-ai-writer` or `ceo-ai-security`, first install
and verify the combined plugin. Then, with permission, remove only those old
registrations through their manager. Preserve local edits and private memory;
never delete cache folders or user preferences manually. See
[migration rules](../INSTALL.md#migration-between-installation-methods).

### What was checked

Package checks cover the six skill directories, exact resource lists, shared
files and relocation of resources. Passing those checks does not establish
behavior quality. Native package installation and
cached-file integrity can be checked separately from model invocation. Historical
macOS checks used Codex CLI 0.147.0 and Claude Code 2.1.232 for the earlier core-only
layout. They do not prove discovery or model behavior for this new layout on every
host. Windows/Linux CI checks packaging and the project installer. See
[development notes](DEVELOPMENT.md).

## Русский

В стабильной версии v0.10.6 нативный плагин `ceo-ai` содержит пять навыков.
В текущих исходниках добавлен шестой навык Evals. Он ещё не выпущен.
Перед установкой проверь состав выбранного релиза.

| Навык | Для чего | Что нужно |
| --- | --- | --- |
| `ceo-ai:ceo-ai` | Обсуждение задач, координация, список локальных навыков и агентов | Разрешённый доступ на чтение для инвентаризации |
| `ceo-ai:writer` | Тексты и редактура в твоём стиле | Без Docker; Python нужен только для сохранения предпочтений |
| `ceo-ai:security` | Аудит приложений, инфраструктуры, ИИ-систем и скиллов; согласованный пентест | Модель приложения и разрешённые инструменты; Docker только для опциональной проверки пакетов через SkillSpector |
| `ceo-ai:debugger` | Воспроизведение и исправление ошибок; рефакторинг с сохранением проверенного поведения | Доступ приложения к нужному коду и проверкам; без встроенной среды исполнения |
| `ceo-ai:user-review` | Проверка сценария глазами уставшего новичка и выбранного профессионала | Разрешённый доступ к материалу; без встроенной среды исполнения |
| `ceo-ai:evals` | Определить критерии проверки до начала работы | Модель приложения и уже выданные права |

В текущих исходниках CEO автоматически использует [Evals](EVALS.md#русский),
прежде чем приступить к задаче или передать её исполнителю. Если нужен только
план проверок, выбери Evals напрямую.

В Claude Code перед именем добавь `/`. Инструкции нужного навыка загружаются по
задаче. Установка не запускает сканирование, не ставит Docker и не включает память.
Плагин не регистрирует агентов, hooks, MCP-серверы или дополнительные права.

### Установка

В диалоге Claude Code выполни по очереди:

```text
/plugin marketplace add bearatol/ceo-ai
/plugin install ceo-ai@ceo-ai-plugins
```

Выбери область проекта. В терминале из папки проекта можно выполнить:

```text
claude plugin marketplace add bearatol/ceo-ai
claude plugin install ceo-ai@ceo-ai-plugins --scope project
```

В Codex CLI с поддержкой плагинов:

```text
codex plugin marketplace add bearatol/ceo-ai --ref main
codex plugin add ceo-ai@ceo-ai-plugins
```

Сначала проверь выбранную сборку по [INSTALL.md](../INSTALL.md). В старом выпуске
навыков может быть меньше. После установки начни новый чат и выбери нужный скилл.
Менеджер использует пользовательский каталог и кэш, даже если Claude включает
плагин только для проекта.

Для Cursor и установки строго внутри проекта остаются проектный установщик и
[APM](APM.md#русский). Установщик на Python ставит только CEO. В текущих
исходниках CEO может наметить простые проверки в чате без отдельного навыка.
Для APM проверь наличие нужных навыков в выбранном релизе.
Плагин доступен из каталога репозитория, а не официальных каталогов OpenAI и Anthropic.

### Security: безопасность

Выбери `ceo-ai:security` для аудита или пентеста в явно согласованных границах.
Навык проверяет код, сайты, API, мобильные приложения, конфигурации,
инфраструктуру, ИИ-системы и пакеты скиллов. Для этого использует модель
и доступные инструменты твоего приложения. Сначала уточняет права на объект,
границы и материалы.
Перед активными тестами объясняет цель, точные действия, возможный вред,
более безопасный вариант, лимиты, остановку и восстановление, затем получает
осознанное согласие. Прежнее согласие действует в неизменных границах; новые
объекты или риски требуют нового. Права приложения и его правила сохраняются.
Отчёт указывает, какие проверки не удалось выполнить и что осталось
неподтверждённым. Он не гарантирует безопасность.
[Процесс, методы и отчёт](SECURITY_SCANNING.md).

Обычный аудит использует модель приложения и доступные ей инструменты.
В плагине нет исполняемых скриптов. По запросу навык CEO составит
[список локальных навыков и агентов](../plugins/ceo-ai/skills/ceo-ai/references/skills/inventory.md)
штатными инструментами чтения в указанной папке.
Адаптер SkillSpector доступен отдельно в исходном репозитории.

### Writer

Выбери `ceo-ai:writer` и попроси: "Собери из заметок пост в моём стиле. Сохрани
полезные детали, без пафоса и рекламного нажима".
[Как управлять предпочтениями](WRITER.md#русский).

### Debugger и User Review

Выбери `ceo-ai:debugger`: «Воспроизведи ошибку сохранения фильтра, проверь причины
и минимальное исправление». Для рефакторинга задай границы и поведение, которое
нужно сохранить. [Примеры и ограничения](DEBUGGER.md#русский).

Выбери `ceo-ai:user-review`: «Проверь этот сценарий глазами уставшего новичка и
опытного маркетолога». Можно выбрать продажи, бизнес, право, разработку или
другую профессию. Опыт рассматривается отдельно от внимания, усталости и
мотивации. Отчёт связывает затруднения и возможные точки ухода с конкретными
наблюдениями, предлагает исправления и компромиссы. Это синтетическая проверка,
а не исследование пользователей, прогноз конверсии или юридическое заключение.
[Примеры и ограничения](USER_REVIEW.md#русский).

### Video Editor

Видеомонтаж перенесён в [Video Editor AI](https://bearatol.github.io/video-editor-ai/).

### Обновление и удаление

Для Claude Code:

```text
claude plugin marketplace update ceo-ai-plugins
claude plugin update ceo-ai@ceo-ai-plugins --scope project
```

Для Codex с Git-каталогом:

```text
codex plugin marketplace upgrade ceo-ai-plugins
codex plugin add ceo-ai@ceo-ai-plugins
```

Локальному каталогу Git-обновление не нужно: используй проверенный локальный
источник и `plugin add`. После обновления начни новый чат. Удаление выполняется
тем же менеджером для `ceo-ai@ceo-ai-plugins` и в прежней области установки.

Если стоят старые отдельные `ceo-ai-writer` или `ceo-ai-security`, сначала установи
и проверь единый пакет. Затем с согласия пользователя удали только старые
регистрации через менеджер. Личные правки и приватную память сохрани.
[Правила перехода](../INSTALL.md#migration-between-installation-methods).

### Что проверено

Проверки пакета охватывают состав шести навыков, общие файлы и перенос ресурсов.
Их успешное прохождение не доказывает качество поведения модели.
Установка пакета, обнаружение навыков и ответ модели проверяются отдельно.
Прежние проверки Codex CLI 0.147.0 и Claude Code 2.1.232 на macOS относились к
пакету с одним навыком. Они не подтверждают работу нового состава во всех
приложениях. [Подробности](DEVELOPMENT.md).

## 简体中文

稳定版 v0.10.6 的 `ceo-ai` 原生插件包含五项技能。当前源码新增了第六项技能 Evals，
尚未发布。安装前请核对所选版本的技能清单。

| 技能 | 用途 | 要求 |
| --- | --- | --- |
| `ceo-ai:ceo-ai` | 讨论决策、协调任务、列出本地技能和代理 | 清点需要获准的只读文件访问 |
| `ceo-ai:writer` | 按你的风格写作和编辑 | 无需 Docker；持久偏好需要 Python |
| `ceo-ai:security` | 审查应用、基础设施、AI 系统和技能；经明确同意的有限渗透测试 | 宿主模型及获准工具；仅可选 SkillSpector 技能包扫描需要 Docker |
| `ceo-ai:debugger` | 复现并修复问题；保持已测试行为的重构 | 宿主可访问相关代码与检查；不捆绑运行环境 |
| `ceo-ai:user-review` | 从疲惫新手和指定专业人士的角度检查流程 | 获准访问审查材料；不捆绑运行环境 |
| `ceo-ai:evals` | 在开始工作前明确验收标准和检查方法 | 宿主模型和现有权限 |

在当前源码中，CEO 会在执行或分派任务前自动使用 [Evals](EVALS.md#简体中文)。
如果只需要检查计划，可以直接选择 Evals。

Claude Code 调用时在名称前加 `/`。按任务加载相应技能。安装不会启动扫描、
安装 Docker 或开启记忆，也不会注册代理、hooks、MCP 服务或新增权限。

### 安装

在 Claude Code 对话中依次运行，选择项目范围：

```text
/plugin marketplace add bearatol/ceo-ai
/plugin install ceo-ai@ceo-ai-plugins
```

支持插件的 Codex CLI：

```text
codex plugin marketplace add bearatol/ceo-ai --ref main
codex plugin add ceo-ai@ceo-ai-plugins
```

先按 [INSTALL.md](../INSTALL.md) 审查所选快照。旧发布版本可能包含更少的技能。
安装后开启新对话。原生管理器会使用用户级目录和缓存。Cursor 可通过
[APM](APM.md#简体中文) 安装，请检查所选版本是否包含所需技能。Python 项目安装器仅提供 CEO。
在当前源码中，即使没有单独的 Evals 技能，CEO 也能在对话中列出基本检查项。

### Security 安全审查

选择 `ceo-ai:security` 进行限定范围的审查，或经明确授权的有限渗透测试。
它使用 AI 应用的模型和可用工具检查代码、网站、API、移动应用、配置、基础设施、AI 系统及技能包。
首先确认目标所有权、范围和材料。主动测试前说明目的、具体操作、可能危害、
更安全的选项、限额、停止及恢复方案，再取得知情同意。范围和风险不变时沿用授权；
新目标或新风险需要重新同意。宿主权限和政策始终有效。报告说明哪些检查无法执行，
以及哪些部分仍未验证；不能保证完全安全。[流程、方法与报告](SECURITY_SCANNING.md)。

常规审查使用宿主模型和获准工具。插件不包含可执行脚本。根据用户的请求，
CEO 技能可使用宿主的只读工具[清点本地技能和代理](../plugins/ceo-ai/skills/ceo-ai/references/skills/inventory.md)。
SkillSpector 适配器作为独立工具保留在源代码仓库中。

### Writer

选择 `ceo-ai:writer`，提供笔记并要求按你的风格整理，保留细节、避免营销腔。
[偏好和记忆管理](WRITER.md#简体中文)。

### Debugger 与 User Review

选择 `ceo-ai:debugger` 来复现错误、验证原因及小范围修复，或在指定范围内重构，
保持已测试的行为。[示例与限制（英俄文）](DEBUGGER.md)。

选择 `ceo-ai:user-review`，从疲惫新手和指定专业人士的角度检查同一任务。
可选择营销、销售、商业、法律或工程等专业。专业知识与注意力、疲劳和动机分别考虑。
报告依据具体观察指出障碍及可能离开的环节，提出修改建议并说明取舍。
这是模拟审查，不是用户研究、转化率预测或法律认证。
[示例与限制（英俄文）](USER_REVIEW.md)。

### Video Editor

视频剪辑已迁移至 [Video Editor AI](https://bearatol.github.io/video-editor-ai/)。

### 更新和卸载

Codex 的 Git 目录先运行 `codex plugin marketplace upgrade ceo-ai-plugins`，
再运行 `codex plugin add ceo-ai@ceo-ai-plugins`。本地目录只需审查本地来源后安装。
Claude Code 使用 `claude plugin marketplace update ceo-ai-plugins` 和
`claude plugin update ceo-ai@ceo-ai-plugins --scope project`。随后开启新对话。
通过原管理器及原范围卸载。若安装过独立的 Writer 或 Security，先验证统一插件，
再经同意移除旧注册，保留私有记忆和用户修改。

### 验证范围

打包检查覆盖六项技能、文件完整性和资源迁移，不证明模型行为的质量。
安装、技能发现与模型调用是
不同的检查；旧主技能的宿主测试不能证明新布局在所有平台均可使用。
[开发说明](DEVELOPMENT.md)。

## Platform references

[OpenAI plugin documentation](https://developers.openai.com/plugins/build/plugins)
and [Claude Code plugin documentation](https://code.claude.com/docs/en/discover-plugins).
