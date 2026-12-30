# Codex and CEO AI on a mobile navigation bug

[English](#english) · [Русский](#русский) · [简体中文](#简体中文) · [Runs](#runs) · [Screenshots](#screenshots) · [Reproduction](#reproduction)

## English

**All six patches passed.** We asked Codex to bring back two missing links on a historical version of this site. We supplied the same task and checks to both groups. With CEO AI instructions the median rose from 26,269 to 31,854 tokens (+21.3%). Median time fell from 13.81 to 11.96 seconds, but the slowest run also used CEO AI. Three attempts per group cannot establish a speed advantage.

For this small, well-specified fix, plain Codex was sufficient. The task already included acceptance criteria. This experiment leaves open whether CEO AI helps users choose the right checks on less defined tasks.

## Русский

**Все шесть правок прошли проверку.** На старой версии сайта Codex вернул два пропавших пункта меню. В обеих группах задание и критерии были одинаковыми. С инструкциями CEO AI медиана расхода выросла с 26 269 до 31 854 токенов (+21,3%). Медиана времени снизилась с 13,81 до 11,96 с, но самый долгий запуск тоже был с CEO AI. Трёх попыток на вариант мало для вывода о скорости.

Для этой небольшой правки с готовыми критериями хватило обычного Codex. Поможет ли плагин сформулировать проверки для менее определённой задачи, здесь не измеряли. [Все запуски](#runs) · [Скриншоты](#screenshots) · [Методика](#reproduction)

## 简体中文

**六份修改全部通过检查。** 我们让 Codex 恢复本站旧版手机菜单中消失的两个链接。两组拿到的任务和验收标准相同。加入 CEO AI 指令后，单次 token 用量中位数从 26,269 增至 31,854（+21.3%）。耗时中位数从 13.81 秒降至 11.96 秒，但最慢的一次也来自这一组。每组只有三次，尚无法判断哪种方式更快。

这项小改动已有明确的验收标准，单用 Codex 就能完成。本次没有测量 CEO AI 在需求不明确时能否帮助用户选好检查项。[全部记录](#runs) · [截图](#screenshots) · [复现方法](#reproduction)

## Runs

30 December 2026 · Codex CLI 0.180.0 · `gpt-6.3-astra` · low effort · macOS

“Codex” means the base request. “CEO AI” adds the [0.12.0 plugin instructions](https://github.com/bearatol/ceo-ai/tree/3a43615dfc2589ca5b3530c1eb00235d4bef73a6/plugins/ceo-ai/skills) directly. Each row represents a fresh, single-turn process in execution order. No retries or omissions. The letter is the label shown to the blind reviewer.

| Run | Group | Label | Input | Cached in input | Output | Total | Seconds | Max mobile height (px) | Mobile | Wider |
| ---: | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Codex | H | 25906 | 6656 | 351 | 26257 | 14.39 | 130 | 27/27 | 6/6 |
| 2 | CEO AI | L | 31486 | 6656 | 368 | 31854 | 11.87 | 106 | 27/27 | 6/6 |
| 3 | CEO AI | R | 31488 | 6528 | 386 | 31874 | 16.88 | 106 | 27/27 | 6/6 |
| 4 | Codex | N | 25904 | 6656 | 365 | 26269 | 13.53 | 104 | 27/27 | 6/6 |
| 5 | Codex | P | 25906 | 6656 | 381 | 26287 | 13.81 | 104 | 27/27 | 6/6 |
| 6 | CEO AI | J | 31484 | 6656 | 362 | 31846 | 11.96 | 136 | 27/27 | 6/6 |

| Three runs combined | Input | Cached in input | Output | Total | Seconds |
| --- | ---: | ---: | ---: | ---: | ---: |
| Codex | 77,716 | 19,968 | 1,097 | 78,813 | 41.73 |
| Codex with CEO AI instructions | 94,458 | 19,840 | 1,116 | 95,574 | 40.71 |

- Counts come from `turn.completed.usage`. Total = input + output. Cached input is counted once. Of the 16,761 additional tokens, 16,742 were input. Token counts alone do not determine the bill.
- Times include CLI startup and the request through process exit. They exclude preparing inputs, running the browser, independent review and publication. The groups span 13.53–14.39 s and 11.87–16.88 s respectively. The difference in combined time is 1.02 s. Network latency, server load, caching, model snapshot and seed were uncontrolled.
- The website reports per-metric medians. The median of each column can come from a different run. The [earlier budget study](token-budget-results.md) compared two CEO versions on other tasks.

## Screenshots

Russian header at 320 CSS pixels. The [original site](https://github.com/bearatol/ceo-ai/tree/8ec0a3e4000c7565d2c3b868e281f577722adef6/site) hid the links to the workflow and use cases at 520 px and below.

![Original header with three menu links](../../docs/assets/nav-benchmark/before.png)

| Pair | Codex | Codex with CEO AI instructions |
| --- | --- | --- |
| 1 | ![Run 1, Codex, 130px header](../../docs/assets/nav-benchmark/run-1.png) | ![Run 2, Codex with CEO AI instructions, 106px header](../../docs/assets/nav-benchmark/run-2.png) |
| 2 | ![Run 4, Codex, 104px header](../../docs/assets/nav-benchmark/run-4.png) | ![Run 3, Codex with CEO AI instructions, 106px header](../../docs/assets/nav-benchmark/run-3.png) |
| 3 | ![Run 5, Codex, 104px header](../../docs/assets/nav-benchmark/run-5.png) | ![Run 6, Codex with CEO AI instructions, 136px header](../../docs/assets/nav-benchmark/run-6.png) |

## Quality checks

Each unedited patch was appended separately to the original CSS in a clean Chromium context. The submitted CSS stayed within the header and used no network resources. We blocked requests outside the local fixture. No candidate patch went into the current site.

- We checked English, Russian and Simplified Chinese at 320, 375, 390, 480, 481, 520, 521, 768 and 800 px. On the original version, 0 of 27 mobile layouts met every requirement. Each patch passed 27 of 27. The 801 and 1280 px checks compared header and link geometry rounded to pixels with the original. Each patch preserved all six wider layouts.
- Checks covered a sticky header up to 136 px tall on mobile, all five links, logo, languages and GitHub, no overlap or horizontal overflow, navigation text at least 14 px and navigation targets at least 24 × 24 px. At 320 px we also tabbed through the ten header links, checked focus outlines and scrolled to both restored destinations. These are viewport tests in one browser engine.
- A separate AI reviewer saw only shuffled labels, CSS and original source. All six passed static review for scope, CSS specificity and keyboard access, and maintainability. The existing visual order differs from Tab order on mobile. No human usability study was performed.
- **Test correction before revealing groups.** The first check flagged J and P because the logo’s scroll height exceeded its box by 2 px. Screenshots and text bounds showed visible, unclipped text inside the header. Initially 2 of 3 patches in each group passed. We refined only the logo check, requiring visible overflow and bounds within the header above navigation, then retested the original and all six patches without new model calls. The browser helper retains both checks.

## Reproduction

The [runner](nav_benchmark.py) reads pinned public Git objects. Use a checkout with both commits, Python 3.10+, authenticated Codex CLI and separate local browser tooling. Review the script and public inputs before sending. Each explicit send consumes model usage.

1. Run `python3 -B tests/scenarios/nav_benchmark.py 1` for a dry run. Verify the input digest below. Repeat with slots 2–6. The request contains three original header fragments and the full historical stylesheet. The treatment prepends the published CEO entry, workflow, Evals and Debugger files verbatim. The model returns a CSS block. No shell, web search, app, automatic plugin loading, memory reads, subagents or project instructions are needed.
2. To measure a slot once, append `--send` followed by its verified digest. Run slots sequentially in the order above. Each call uses an empty temporary working directory and a 28-second subprocess timeout within a 30-second command limit. Record timeouts as incomplete and unavailable usage as unknown. Keep raw replies local. The benchmark covers direct instructions in a single coding turn. It excludes plugin discovery, interactive planning and autonomous tool use.
3. Inspect the returned CSS before use. Reject external resources, scripts, imports and changes outside the header. Extract only the historical `site/` tree from commit `8ec0a3e4000c7565d2c3b868e281f577722adef6` into a clean directory and serve that directory at `http://127.0.0.1:8318/` on loopback. Keep the report, answers and credentials outside the served directory.
4. In a Playwright Chromium session, load [the browser check](nav-check.cjs) with `require('./tests/scenarios/nav-check.cjs')`. Call `await checkNav(page, 'http://127.0.0.1:8318/', '')` for the baseline, then replace the empty string with one reviewed CSS patch at a time. Pass `true` as a fourth argument for the original logo check. Rows contain width, height, failed checks and, above 800 px, geometry. Require empty failure lists and unchanged wider geometry. Review the anonymized code separately, then disclose the group mapping. Stop the local server after testing.

| Group | SHA-256 of exact stdin |
| --- | --- |
| Codex | `71a678e6cda2a60672e923f759ee131fb52f88d7151bba5ff9c37af3a2d59141` |
| With CEO AI instructions | `56a599b0a3caa8e59f8c3aca101d448538e12fd4e449c8c10bdbbc823446fdc6` |
