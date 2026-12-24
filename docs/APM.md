# Install with Microsoft APM

[English](#english) · [Русский](#русский) · [简体中文](#简体中文)

## English

**All projects in one profile** — install once with `--global`. Omit the flag for
one project. The scope flag does not change which skills a release contains.
Stable v0.10.6 packages five skills. Earlier APM packages may have only CEO.
This unreleased checkout adds a sixth skill, Evals. Check the selected release
before installing.

If you already use APM, send this to your agent:

> Install all five CEO AI skills for all my Codex projects with Microsoft APM
> `--global`. Check the stable release, existing installations and local edits.
> If the release has only CEO, stop and explain the native plugin option.
> Verify all five skills and tell me how to invoke them.
> Follow https://github.com/bearatol/ceo-ai/blob/main/INSTALL.md.

For Claude Code or Cursor, change the app name. For one project, replace
“all my Codex projects” with “this Codex project” and remove `--global`.
See [commands and checks](#commands-and-checks) before running APM.

## Русский

**Для всех проектов одного профиля** установите CEO AI один раз с `--global`.
Без флага APM установит навыки в текущий проект. Состав зависит от версии пакета.
В стабильной версии v0.10.6 пять навыков. В старых пакетах APM может быть
только CEO. В текущих исходниках добавлен шестой навык Evals. Он ещё не выпущен.

Если APM уже установлен, отправьте агенту такой запрос.

> Установи все пять навыков CEO AI для всех моих проектов в Codex через
> Microsoft APM с `--global`. Проверь стабильный релиз, прежние установки
> и локальные правки. Если в релизе есть только CEO, остановись и расскажи
> про установку полного плагина. Проверь все пять навыков и покажи, как их
> вызвать. Следуй инструкции https://github.com/bearatol/ceo-ai/blob/main/INSTALL.md.

Для Claude Code или Cursor замените название приложения. Для одного проекта
укажите «в этот проект Codex» вместо «для всех моих проектов в Codex» и уберите
`--global`. Перед запуском сверьтесь с [командами и проверками](#commands-and-checks).

## 简体中文

**同一用户配置下的所有项目**只需用 `--global` 安装一次。去掉该参数即可仅安装到当前项目。
技能数量取决于所选版本。稳定版 v0.10.6 包含五项技能，旧版 APM 包可能只有 CEO。
当前源码新增了第六项技能 Evals，尚未发布。

如果已安装 Microsoft APM，请向智能体发送以下请求。

> 请使用 Microsoft APM 的 `--global` 为我的所有 Codex 项目安装 CEO AI 的五项技能。
> 请检查稳定版、已有安装和本地修改。如果该版本只有 CEO，请先停下并说明原生插件方案。
> 请验证全部五项技能并说明调用方式。遵循 https://github.com/bearatol/ceo-ai/blob/main/INSTALL.md 中的说明。

使用 Claude Code 或 Cursor 时，请替换应用名称。仅安装到当前项目时，把“我的所有 Codex 项目”
改为“当前 Codex 项目”并删除 `--global`。运行前请参阅[命令和检查](#commands-and-checks)。

## Commands and checks

| Skill | APM | Native plugin |
| --- | --- | --- |
| CEO | `ceo-ai` | `ceo-ai:ceo-ai` |
| Writer | `ceo-ai-writer` | `ceo-ai:writer` |
| Security | `ceo-ai-security` | `ceo-ai:security` |
| Debugger | `ceo-ai-debugger` | `ceo-ai:debugger` |
| User Review | `ceo-ai-user-review` | `ceo-ai:user-review` |
| [Evals](EVALS.md) (unreleased) | `ceo-ai-evals` | `ceo-ai:evals` |

1. Follow [release selection](../INSTALL.md#choose-and-inspect-the-release).
   Inspect `apm.yml` and all `.apm/skills/<name>/SKILL.md` entries at the
   selected commit. Check for saved skill filters in the APM manifest.
   Never substitute a development branch or change managers silently.
2. Check the [APM target and scope](https://microsoft.github.io/apm/consumer/choose-harnesses/).
   By default, Codex and Cursor share `.agents/skills`. Claude Code uses
   `.claude/skills`. These paths are relative to the project or, with
   `--global`, the user home. Verify any custom paths and shared consumers.
   Global APM state normally lives in `~/.apm`. A project install may also use
   user-level caches. Explain the scope and respect existing permissions.
3. For a fresh install, review the checker and run it from the selected checkout
   with Python 3.10+ and the actual absolute skills directory. Stop on any
   existing destination, link, unknown owner or unexpected APM plan. Never force
   replacement. If Python is unavailable, perform the same path and byte checks
   with trusted tools before proceeding.

```sh
python3 -B scripts/apm_skills.py --preflight "${SKILLS_DIR:?}"
```

4. In a shell with `CEO_COMMIT` set to the reviewed full Git commit ID, choose
   **one** command. Use `--target claude` or `--target cursor` as appropriate.
   Run the project command from the consumer project.

```sh
# All projects / Все проекты / 所有项目
apm install --global "bearatol/ceo-ai#${CEO_COMMIT:?}" --target codex --no-trust-bin

# One project / Один проект / 当前项目
apm install "bearatol/ceo-ai#${CEO_COMMIT:?}" --target codex --no-trust-bin
```

5. Check the resolved commit, target and file list in the lockfile. Run
   `apm audit --ci --no-policy` from the directory containing the relevant APM
   manifest (the project or APM home). This content check skips policy discovery.
   Run required organizational checks separately. From the reviewed release
   checkout compare every installed skill directory with its expected files.

```sh
python3 -B scripts/apm_skills.py --installed "${SKILLS_DIR:?}"
```

6. Open a new chat. Verify each APM name from the selected commit. In Codex,
   try `$ceo-ai` or `$ceo-ai-writer`. For a global install, check another
   project in the same profile. Report file verification and host discovery
   separately. Skills are available on demand. No automatic agent registration,
   hooks, global rules or MCP servers are included.

## Updates and removal

Preserve the manager and scope. Before either operation, audit and compare
against the **installed** commit. Make and verify a local backup of the affected
skills, manifest and lockfile in an approved private location before any change.

For a legacy core-only deployment, use its
reviewed `scripts/install.py check-package --project /absolute/root --host codex`
with the actual project or home and host. This only checks the installed files
against their own manifest. Separately compare the complete installed tree,
including that manifest, byte for byte with `.apm/skills/ceo-ai` at the reviewed
installed commit. Reject extra files and links.

Compare the installed and target skill lists before upgrading. Each new destination
must be absent, including links. A core-only install adds four destinations
when upgrading to v0.10.6 or five when moving to this checkout. From v0.10.6
to this checkout, check the one new destination, `ceo-ai-evals`. Preserve local
edits, unrelated skills and other dependencies. Stop on discrepancies.
A frozen lockfile alone cannot protect local edits.

For an approved update repeat the install with the new reviewed commit, then
verify again. To remove the package use `apm uninstall --global bearatol/ceo-ai`
for a user installation or `apm uninstall bearatol/ceo-ai` for a project.
Inspect the remaining files and APM state. If an update or removal is interrupted,
preserve the remaining files and compare them with the backup. Review recovery
with the same manager before retrying. Never overwrite unrelated changes.

## What was tested

These checks predate Evals. Local tests used APM 0.35.0 on macOS, disposable
home and project directories, and Codex, Claude Code and Cursor targets.
Checks covered both scopes, all five
skill trees, audit, detection of local changes and removal. A Codex fixture
also exercised an upgrade from one skill to five. Codex CLI 0.172.0 discovered
all five skills in two projects after one global install and only in the target
project after a project install. GitHub download, organization policies and
model invocation in the host apps were outside these checks.
