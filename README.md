# CEO AI

[English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh-CN.md)

**Tests passed. Ready to merge?**

CEO AI is a free, open-source plugin for **Codex, Claude Code and Cursor**.
The plugin proposes checks before you change code. Before merging, see what passed, what broke and what’s still untested.

*One request · Sample replies*

> “Speed up GET /projects. Keep the API behavior unchanged.”

| Without CEO AI | With CEO AI |
| --- | --- |
| Added caching. Tests passed. The PR is ready. | ✓ Repeat requests are faster.<br>✗ Renamed projects still show the old name.<br>? Load testing is pending.<br>**Hold the merge.** |

## Quick start

1. **[Install](https://bearatol.github.io/ceo-ai/#install) or [update](https://bearatol.github.io/ceo-ai/#update) CEO AI.** Choose your app and send the copied request in your project chat.
2. **Open a new chat.** Plugin — `ceo-ai:ceo-ai` in Codex, `/ceo-ai:ceo-ai` in Claude Code. Project or APM — `$ceo-ai` in Codex, `/ceo-ai` in Claude Code and Cursor.
3. **Ask** “I want to cache GET /projects. Suggest three checks before merging. Plan only.”

**Example reply** — Compare response times with and without caching, check the name after a rename and measure latency under load.

### How Codex fixed the mobile menu

An earlier version of this site hid two links at widths up to 520px. We gave Codex the same CSS and asked it to restore the links while keeping the header compact.

| Metric | Codex | Codex with CEO AI |
| --- | ---: | ---: |
| Patches that passed | 3 of 3 | 3 of 3 |
| Time | 13.81 s | 11.96 s |
| Tokens | 26,269 | 31,854 |

**All six patches passed across three languages and 11 screen widths. Codex alone was enough for this fix.** Adding CEO AI instructions raised median token usage by 21.3%. Responses in that group took 11.87–16.88 seconds. Three runs per group are too few to establish a speed advantage.

Time and tokens are medians per run. We supplied CEO AI 0.12.0 instructions directly and measured one response per run with tools off.
[All six runs, screenshots and method](tests/scenarios/navigation-results.md#english)

### More ways to use CEO AI

| Problem | How CEO AI helps |
| --- | --- |
| A feature turns into a rewrite | Limit the first PR and agree on acceptance criteria. |
| A test fails only in CI | Compare logs and suggest a local reproduction. |
| A refactor could break the API | Compare responses from both versions on identical inputs. |
| A PR is hard to review | Identify affected workflows and missing tests. |
| The cache might return another user’s data | Review where the code checks access. |
| Release readiness is unclear | Separate passing checks, failures and missing evidence. |
| Repeated checks use up tokens | Reuse current results while keeping mandatory checks. |

[See examples](https://bearatol.github.io/ceo-ai/#conversation) · [Installation options](INSTALL.md)

### Why install a plugin if I can ask AI to check its work?

You can write your own checklist. With CEO AI you can start with the task. CEO proposes checks you may have missed, lets you edit them and uses the same list in its final report. You can see which steps still need your attention without rewriting the instructions every time.

### What happens to token usage?

CEO adjusts its plan to the complexity and risk of the task. It reuses valid
checks, revisits remaining costs around 80% of the estimate and keeps mandatory
reviews in the plan. A hard limit can leave work blocked.

On three tasks in Codex, the CEO instructions from v0.12.0 used **6.3% fewer tokens**
than v0.11.0 (49,863 vs 53,213). Each version produced one reply per task with tools
disabled. Both passed the same checks. Your savings may differ. Your AI provider’s rates apply.
[Measurements and reproduction steps](tests/scenarios/token-budget-results.md) · [Six example dialogues](docs/DIALOGUE.md)

## Decide how to check the result

CEO automatically uses **[Evals](docs/EVALS.md#english)**
before work begins. CEO shows the level, reason and numbered checks. **Quick** takes
one line and continues immediately. **Standard** and **Deep** wait for your
approval of the plan and checks. Edit them by ID. The same IDs link each
result to its evidence.

If you only need a plan, select `ceo-ai:evals` in the plugin or `ceo-ai-evals` in APM.

> Plan checks for CSV export. When I filter 100 orders down to 12, the file
> must contain exactly those 12 orders, once each. Tell me what to compare.
> Make no changes.

## Security checks during indexing

CEO AI checks selected skills and agents locally during indexing without running
their content. The native plugin can fetch a verified helper after you approve
the download, execution and scope. The helper needs Python 3.10+ on macOS, Linux or native Windows (fixed local NTFS),
with no Docker, LLM or API calls. Reports show risk signals, unchecked content
and unverified trust. No findings does not mean safe.

**[First scan: install → “Check my skills” → read the result](docs/QUICKSTART.md).**
Windows scanning refuses network drives, reparse points and package aliases. See
[Windows scope and commands](docs/SECURITY_SCANNING.md#windows).

## Audit your application or system

Select **`ceo-ai:security`** in the same plugin for evidence-based audits of code,
websites, APIs, mobile apps, configuration, infrastructure, AI systems and skill
packages, plus explicitly authorized, bounded penetration tests. It uses your
host model and available tools; ordinary audits have no Docker prerequisite.
Before active tests it explains the target, purpose, exact actions, risks,
safer options, limits and stop/recovery plan, then obtains your informed consent.
The report states which checks could not run and what remains unverified.
No report guarantees complete security.
[Security workflow and limits](docs/SECURITY_SCANNING.md).

### Optional skill-package scan

For skill packages only, the optional SkillSpector adapter needs separately
prepared Docker tooling and a reviewed image. Copy the setup request from the
[ARM64 Docker walkthrough](docs/DOCKER_SCAN.md); the agent checks compatibility,
explains preparation and runs a smoke test. Those scanner requirements do not
apply to ordinary Security audits.

## Keep what worked

Use **`ceo-ai:writer`** for PR descriptions, upgrade guides and release notes. It follows your writing style and saves preferences only with your permission. [Use Writer and manage preferences](docs/WRITER.md).

CEO AI checks existing solutions and relevant documented practices before
inventing a new approach. With your permission, it can retain project lessons,
design patterns and separately approved user preferences. Memory starts off.
Every save is announced; you can view, correct, delete or disable it in plain
language. [Memory and templates](docs/MEMORY.md#english).

## Debug code and review the user experience

The native plugin also includes **`ceo-ai:debugger`** to reproduce bugs, test
possible causes and verify a small fix, or refactor within a defined scope while
preserving tested behavior. [Debugger guide](docs/DEBUGGER.md#english).

Use **`ceo-ai:user-review`** to examine a flow as a tired novice and as a chosen
professional. It keeps expertise separate from attention, fatigue and motivation,
points to concrete friction or possible exit points, and proposes fixes with
tradeoffs. These are synthetic hypotheses, not user research or conversion
predictions. [User Review guide](docs/USER_REVIEW.md#english).

Video editing is available separately in [Video Editor AI](https://bearatol.github.io/video-editor-ai/).

For **all projects** in one profile, install once with [Microsoft APM](docs/APM.md#english) `--global`.
The v0.12.0 plugin and APM package include six skills. Check your chosen release.
The Python installer provides only CEO, which can outline basic checks in chat.

## Get started

Open your project in **Codex, Claude Code or Cursor** and send:

```text
Install CEO AI for my current AI app using these instructions.
Check existing installations and use a native plugin where supported.
Explain the installation scope first; preserve my current project and local edits.
https://github.com/bearatol/ceo-ai/blob/main/INSTALL.md
```

The agent selects the latest stable release unless you request a specific version.

Codex and Claude Code can use the plugin manager. Cursor supports APM and the project
installer, which also remains available for Codex and Claude Code on Windows,
macOS and Linux. Native plugin managers store some settings outside the project.
You do not need to create folders or copy files yourself.

After installation, start a new chat. For a plugin, select **`ceo-ai:ceo-ai`**
in Codex or invoke **`/ceo-ai:ceo-ai`** in Claude Code. With the project installer,
use **`$ceo-ai`** in Codex or **`/ceo-ai`** in Claude Code and Cursor.

[Plugin setup, updates and migration](docs/PLUGINS.md#english) ·
[Microsoft APM](docs/APM.md#english)

### Install individual skills

With Node.js 22.20 or later, you can select individual skills through the
[Skills CLI](https://github.com/vercel-labs/skills/blob/main/README.md):

```sh
npx skills add bearatol/ceo-ai
```

[CEO AI on skills.sh](https://skills.sh/bearatol/ceo-ai) ·
[SkillsMP search](https://skillsmp.com/search?q=bearatol%2Fceo-ai&sortBy=stars).
SkillsMP indexing has been requested; listing is not yet confirmed.

Choose the skills, target agent, and installation scope in the prompts. Preserve
local changes before replacing an existing installation. This installs skills,
not the native plugin. [Catalog status and distribution guide](docs/DISTRIBUTION.md).

## Things to ask

> Add pagination to GET /projects. First show how to keep older clients working.

> Compare this PR with the main branch. Find behavior changes that tests miss.

> Draft a rollback plan for the migration. Don’t run anything.

Start with the outcome you want. Add a deadline, budget, or other constraints
if you have them. You do not need to prepare a long brief.

## A short example

Illustrative dialogue, not a recorded run or a benchmark:

> **You:** Let's rewrite the service from scratch. It is too slow.
>
> **CEO:** Which part is slow, and what have you measured? A rewrite might be
> expensive without fixing the cause.
>
> **You:** Report generation takes too long. The rest works well.
>
> **CEO:** Start with one report: measure its runtime, find the slowest step,
> and test a targeted change. Compare the result before deciding on a rewrite.

The discussion produces a concrete next step and a way to judge it. For code
changes, CEO can then help implement the plan and check the result.

## Compatibility and checks

| Installation method | Verified | Still unverified |
| --- | --- | --- |
| Earlier core-only Codex / Claude Code plugins | Install, update, removal and skill discovery on macOS | Invocation of the new build from an installed plugin and native managers on Windows/Linux |
| Project installer, all three tools | File lifecycle in Windows, Linux and macOS CI | Skill invocation in the apps |
| APM 0.35.0 / CEO AI 0.10.6 | Five skills, project and user scope, macOS | GitHub download and host invocation |

The native checks used Codex CLI 0.147.0 and Claude Code 2.1.232 with the earlier
core-only layout. Codex CLI 0.180.0 listed six skills in this checkout's local
plugin catalog and in a test project populated with the APM skill files.
See [test evidence and limitations](docs/PLUGINS.md#what-was-checked) and
[automated checks](https://github.com/bearatol/ceo-ai/actions/workflows/checks.yml).

## How it helps

- **Discusses the choice.** Asks about facts that could change the decision,
  explains objections, and revises its own advice when new evidence appears.
- **Organizes the work.** Breaks a large task into clear steps. If your app
  supports other AI assistants, it can assign implementation to one and ask
  another to review the result.
- **Checks specific things.** For code: tests and whether it meets the request.
  For writing: clarity, contradictions, and unsupported claims.
  For plans: missing steps, dependencies, and ways to recover from a poor choice.
- **Gets a second opinion.** Before a decision with a high cost of failure,
  asks a separate AI assistant to look for weaknesses in the proposed approach.
  This is a review inside your app. No human is contacted.

A simple question should not require a team meeting. If additional AI assistants
are unavailable, CEO should say so. It must not present its own repeated check
as an independent review.

**[Website](https://bearatol.github.io/ceo-ai/) · [Development examples](https://bearatol.github.io/ceo-ai/#cases) · [Security](https://bearatol.github.io/ceo-ai/#security) · [Install](https://bearatol.github.io/ceo-ai/#install) · [Help](https://bearatol.github.io/ceo-ai/#help)**

## Help and project updates

If installation stops or the skill does not appear, start with
[installation help](docs/HELP.md). You can also [report a problem](https://github.com/bearatol/ceo-ai/issues/new/choose).
See [changes and migration notes](CHANGELOG.md), [releases](https://github.com/bearatol/ceo-ai/releases),
[contribution guidelines](CONTRIBUTING.md) and [private security reports](SECURITY.md).

## Update or remove

Ask your agent to update or remove CEO AI using the same method that installed
it. Share [INSTALL.md](INSTALL.md). Removing a Codex user-level plugin affects
all projects using it; removing a project skill affects that project, including
Cursor if it shares the folder. Preserve local edits before either operation.

CEO AI uses your current model and tools. AI answers need checking; a second
opinion can also be wrong. CEO gains no extra permissions and does not replace
security reviews required by your project.

[Development and verification](docs/DEVELOPMENT.md) ·
[Distribution and catalog status](docs/DISTRIBUTION.md) ·
[CEO workflow details](docs/CEO_GUIDE.md) · [MIT](LICENSE)

## Author

[![CEO AI on skills.sh](https://skills.sh/b/bearatol/ceo-ai)](https://skills.sh/bearatol/ceo-ai)

[Telegram @bearatol](https://t.me/bearatol) · [LinkedIn](https://www.linkedin.com/in/mikhail-diesperov/)
