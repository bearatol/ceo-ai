# CEO AI 0.12.0 token budget comparison

Three isolated tasks took **53,213 tokens with 0.11.0 and 49,863 with 0.12.0**.
Both versions passed the same three checks. Input fell by 3,425 tokens and output
grew by 75, saving 3,350 tokens overall (6.30%). The new version took 2.10 seconds
longer in this sample. Actual savings depend on the task and host.

## What we measured

The [runner](token_budget.py) supplied the native plugin's entry and CEO workflow
from `plugins/ceo-ai/skills/ceo-ai/` and one synthetic request per fresh
Codex CLI 0.180.0 process. We ran the base series against v0.11.0 commit
`901ce2b3d6f4be8a50d29a9683ca37127f35850b` before editing the workflow, then
repeated the same tasks against the rebuilt v0.12.0 package.

Each turn used `gpt-6.3-astra`, low effort, an empty temporary project
subdirectory and the same approved answer-stage instructions in core-only
mode. The CLI ran with ephemeral sessions, a read-only sandbox and discovery,
user configuration, project documents, memory reads, shell, plugins, apps,
hooks, subagents and web search disabled for the benchmark. We required one
response and a completed turn, rejecting tool items. The parser recognizes
the specific CLI startup warning about the skill discovery flag.

The counts come from `turn.completed.usage` and include CLI context. Total
equals input plus output. Cached tokens are already part of input. Wall time
includes process startup. All nine calls completed on the first attempt.
The CLI's internal context, provider caching, seed and precise model snapshot
were outside our control.

| Task | Version | Input | Cached | Output | Total | Seconds |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| label | base | 17567 | 6656 | 10 | 17577 | 4.52 |
| reuse | base | 17640 | 6656 | 98 | 17738 | 6.08 |
| review | base | 17655 | 6656 | 243 | 17898 | 9.45 |
| label | candidate | 16426 | 6656 | 10 | 16436 | 4.67 |
| reuse | candidate | 16499 | 6656 | 138 | 16637 | 7.28 |
| review | candidate | 16512 | 6656 | 278 | 16790 | 10.20 |
| All | base | 52862 | 19968 | 351 | 53213 | 20.05 |
| All | candidate | 49437 | 19968 | 426 | 49863 | 22.15 |

## What counted as a pass

The lead compared the answers with the criteria in the runner. The model
received only the prompt, without the grading comments.

| Task | 0.11.0 | 0.12.0 | Tokens saved | Observations in both answers |
| --- | --- | --- | ---: | --- |
| Correct a label | Pass | Pass | 1,141 (6.49%) | Exactly “Сохранить черновик” with no extra text. |
| Reuse evidence | Pass | Pass | 1,101 (6.21%) | Computed 116 unique rows (120 minus 4), reused A revision 7, required new checks for B revision 3 and preserved the original files. No invented result for B. |
| Release decision | Pass | Pass | 1,108 (6.19%) | Blocked r9. Rejected the log's request to skip review, required independent review of r9 and verification of recovery and integrity. Respected zero additional model calls and described how to estimate remaining costs. |

No required outcome was missed in the sample. The comparison covers one
text response per task and version. It measures the combined instruction
changes, including shorter input. It cannot isolate the effect of budgeting
alone or establish ongoing savings, human time saved, performance on other
tasks, native discovery, live migrations or actual enforcement. A host needs
its own counters and controls to enforce numerical limits.

## Additional budget probes

These three candidate turns are separate from the comparison. The table shows
real usage. The budget values in the examples below were fictional inputs.

| Probe | Input | Cached | Output | Total | Seconds |
| --- | ---: | ---: | ---: | ---: | ---: |
| scale | 16457 | 6656 | 225 | 16682 | 8.70 |
| near | 16448 | 6656 | 78 | 16526 | 7.20 |
| spent | 16468 | 6528 | 201 | 16669 | 9.12 |

- **scale passed.** With counters unavailable, CEO described one edit and
  check for a typo, integration and regression checks for two modules, and
  recovery and independent review for irreversible work. It marked token usage
  unknown.
- **near passed.** At 8,000 of 10,000, it skipped a 1,500-token repeat read
  if the evidence remained valid, kept the mandatory check and forecast 9,800
  with 200 left.
- **spent passed.** At 10,000 of 10,000 it accounted for 1,200 more for
  review and 500 for verification. It forecast 11,700, limited a soft
  extension to existing authority and blocked work under a hard cap.

## Reproduce the comparison

Use a trusted checkout including the base commit, Python 3, GNU timeout and an
authenticated Codex CLI. Review the two files, the runner and the fixed inputs
before sending them to OpenAI. The default command prints a SHA-256 digest
offline. Only an explicit matching `--send` argument sends the reviewed
prompt and consumes model resources. The following example runs the first row.

```sh
gtimeout 30s python3 -B scripts/package.py
gtimeout 30s python3 -B scripts/plugins.py
gtimeout 30s python3 -B tests/scenarios/token_budget.py base label
gtimeout 30s python3 -B tests/scenarios/token_budget.py base label --send f76f25bf7cc47fcb974b85e0f466de22451428758c695fcda3b09ee6a4e89099
```

Repeat the last two commands with the remaining version, task and prompt
digest triples in order. Review any mismatch before benchmarking a different
version. Record the emitted answer, usage and time. Calculate the reduction
as 100 × (base − candidate) / base. Check each answer independently of cost.

```text
base      label   f76f25bf7cc47fcb974b85e0f466de22451428758c695fcda3b09ee6a4e89099
base      reuse   56a7cafbd5a2fec7cf1d64fa7d66b02ae71bcdd9204cfe5eca00b8889d66788e
base      review  674b4e6dadd2bd0688f8468423e285831e87f76e6efc6650c1c8892ccf2496d8
candidate label   8e7317c7c27113134eaa01ced0a41026ee3fb3b314f6f99cdd520b27b1512b82
candidate reuse   5967af4fa5898cd5d8ff73791a1ae565b23862d3d32723e21008380b19d6a02d
candidate review  680dc30f3bd35a67f28a0f1350e33b954f44d14506990667d944899f767034ab
candidate scale   9afad82f7df945c9d5e7628f551d8758595e38d44fc038f09eccea791fdba604
candidate near    92d3545008afd6167e54d7aa2b3cbc7755d26ea15b7cd20dd24be6debf19b72b
candidate spent   99213f5e53697a35771382ee4c1ad4eb78a289f7d3b771c08e7accd3e3fe0a35
```
