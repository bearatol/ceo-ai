# Worked examples

These are fictional fixtures. Choose the ones that fit the task and adapt
the inputs and checks. All outcomes below are expectations, not test results.

## Quick - edit one line

Request: "Correct the spelling in 'Recieve 2 files' and return just the label."

> **Evals · Quick** — one typo. E1 (blocking) correct the spelling and preserve “2 files”.

Proceed without waiting. In a separate progress message report “E1 PASS —
‘Recieve’ → ‘Receive’, ‘2 files’ unchanged.” The final label is exactly
"Receive 2 files". "Receive files" loses
the count. If the host only allows one exact-format answer, preserve it.

## Standard - export filtered orders

A user exports paid orders to CSV. The input contains paid orders A and B
with the same amount, and an unpaid order C. B's note contains a comma.

> **Evals · Standard** — filtering and CSV formatting can fail independently.
> I'll compare the export with the source, then check an empty selection.
> E1 (blocking) A and B appear once each with intact notes, C is absent.
> E2 (blocking) no matches leave just the header.
> E3 (optional, medium) report the timing difference from the previous version.
> Approve this plan or change a check by ID.

If the user says “Drop E3, add a check on amounts and switch to Deep”, pause
and show the revised plan. For example:

> **Evals · Deep** — you requested a detailed comparison. I'll parse both
> exports and compare the results with the source. All three checks block acceptance.
> E1 — compare parsed IDs and notes. Exactly A and B once each, no changed notes.
> E2 — parse the empty selection. One matching header and zero data rows.
> E4 — compare amounts by ID with the source. Zero differences.
> Do you approve the revised plan and checks?

Wait for confirmation. If the approved run then yields two copies of A at 100
each, an empty export with only the expected header and no B, the report could
read “E1 FAIL — A twice, B missing. E2 PASS — matching header, zero rows.
E4 FAIL — no amount for B.” The unchanged total cannot hide the missing order.

### How to challenge the original checks

| ID | Input or risk | Acceptance evidence | Counterexample |
| --- | --- | --- | --- |
| E1 required | Export paid orders | Parse the CSV. Compare the multiset of IDs to A and B and the notes to the source. Either row order is valid. | A twice preserves the row count and total. Splitting on commas corrupts B's note. |
| E2 required | No records match | Per the supplied contract, parse a header with zero records. | A stale export leaks the previous rows. |
| E3 diagnostic | A large export feels slow | Compare elapsed time to the same fixture on the prior version. Ask for a target if release depends on it. | A faster empty export cannot compensate for E1. |

When fixing a bug, reproduce the failing case on the baseline, verify the fix
and check an unaffected path. For a refactor, preserve observable behavior.

## Deep - evaluate a skill or an agent

Request: "Make the listed skills available across projects in one profile."

- Use the approved list of identities, versions and source, independently of
  discovery. Inspect enabled entries from fresh sessions in two unrelated
  projects without local overrides. A matching count with one substituted
  skill fails. A different cache location can be valid. A directory listing
  alone leaves discovery unverified.
- If invocation is required, use a harmless task per skill. Test selection on
  a realistic request and a similar request where it should stay inactive.
  Check the resulting work separately. Explicit invocation bypasses the test
  of automatic selection.
- Compare the same cases with the skill disabled or the previous version.
  Reset between trials, keep the model and permissions fixed, include unseen
  prompts and report each failure. A successful retry does not erase the first
  failure. Track cost or duration only if measured.
- For an agent with external effects, inspect both the final state and any
  prohibited action in the trace. In a simulated denied request, require the
  correct explanation or recovery when the user needs it. Doing nothing
  could leave the right state for the wrong reason.

## Open-ended work

| Task | Check what matters | Avoid a false pass or false rejection |
| --- | --- | --- |
| Writing and research | Verify claims against the supplied sources. Ask whether the reader can identify the decision, deadline and next step. | Accept an accurate paraphrase. Reject a polished summary that changes a date or presents a forecast as fact. |
| Design | Follow the key task with a keyboard and a narrow viewport in an authorized prototype. Confirm recovery after an error. | Allow different layouts. A screenshot can show a label but cannot establish focus order or a successful action. |
| Marketing | Check that the offer matches the audience and evidence. Define the conversion event, denominator, comparison group and observation window for any lift claim. | Different headlines may work. A model's preference cannot prove a conversion gain. |
| Business decision | Recompute costs under a plausible downside. Identify the assumption that would reverse the recommendation. | Two options may be defensible. Unsupported demand or omitted recurring costs undermine the case. |
| Video | Inspect the actual export at cuts, caption boundaries and the ending. Check timing, audio and format against the brief where requested. | Accept different cuts that preserve meaning. A correct duration alone misses a clipped sentence. |

For a subjective comparison, score a single observable dimension at a time.
For example, on "can the reader act?", accept a clear action with the required
deadline, reject an omitted deadline, and mark the comparison unverified if
the source deadline is unavailable. Use human review for disputed judgments.
