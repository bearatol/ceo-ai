# Changelog

## 0.12.0 - 2026-12-29

### Plan for the checks that matter

CEO now budgets for the complexity and risk of the work. It reuses evidence
while the inputs still match, revisits the forecast at about 80% and explains
what extra work would be needed. User limits and mandatory reviews still apply.

- See how a booking can disappear even when the row count looks right. The
  website and README now show how to try the workflow in English, Russian and
  Simplified Chinese.
- In three isolated Codex tasks, total usage fell from 53,213 to 49,863 tokens.
  Both versions passed the same checks. The [comparison](tests/scenarios/token-budget-results.md)
  covers one run per version per task. Savings vary.
- Update through your existing installation method. The native plugin and
  full Microsoft APM package include six skills. The Python installer provides
  CEO with built-in basic checks.

## 0.11.0 - 2026-12-24

### See what CEO will check before work starts

A report can list the right number of bookings and still leave a customer out.
If one booking appears twice, the count alone will never tell you. CEO now
uses [Evals](docs/EVALS.md) to show what it will compare, why each check
matters and how you can change the plan.

- **Quick** shows one line and proceeds. **Standard** waits for your approval
  of the plan and numbered checks. **Deep** adds the method, evidence and
  acceptance threshold for each check before you decide.
- Edit the plan in plain language. For example, “Drop E3 and check for double
  bookings instead.” New checks get new IDs. The final report uses the same
  IDs to show what passed, what failed and where evidence is missing.
- For a plan alone, choose `ceo-ai:evals` in the plugin or `ceo-ai-evals`
  in Microsoft APM. Both packages now include six skills. The Python installer
  still provides CEO alone, with basic checks built in.

Update with your existing manager and scope. For APM, check saved skill
filters and the new destination before upgrading. See [installation](INSTALL.md)
and [the booking example](docs/DIALOGUE.md#evals).

## 0.10.6 - 2026-12-19

- Ship all five skills through Microsoft APM. Install once per profile with
  `--global` or in one project without it. Verify every deployed skill against
  the reviewed checkout. The Python installer continues to install CEO alone.

- Before upgrading a core-only APM installation, check ownership and local
  edits at the four new destinations. Keep the existing manager and scope.
  See [APM checks and migration](docs/APM.md#updates-and-removal).
- Tested on macOS with APM 0.35.0 for Codex, Claude Code and Cursor. Verified
  Codex CLI discovery in two projects. APM on other operating systems and
  model invocation remain unverified.

## 0.10.5 - 2026-11-20

- Move video editing to the standalone [Video Editor AI](https://github.com/bearatol/video-editor-ai) plugin.
  CEO AI now ships its five decision and work skills.

## 0.10.4 - 2026-11-20

- For local video editing, install FFmpeg through a supported package manager
  only when the user explicitly requests it. Verify FFmpeg and ffprobe before
  resuming the requested edit.

- Use authorized read-only file tools and a strict JSON schema for native skill
  and agent inventory. No runner, downloads or cache are needed.
- Add Russian discovery keywords for the video editing skill and its Claude
  catalog listing.

## 0.10.2 - 2026-11-20

- Publish six native skills without bundled executable scripts. For an
  approved inventory request, the agent can invoke a separately provisioned
  runner that downloads and verifies the release helper. Project and APM inventory scripts remain
  available from their existing install routes.

- Ship each skill's version marker in the native plugin as `VERSION.md`, because
  Anthropic's plugin directory accepts only known text and image types. The
  APM bundle and installers keep `VERSION`. Updating the native plugin removes
  the old `VERSION` files as a reviewed layout change.

## 0.10.1 - 2026-11-19

- Prepare the native plugin for Anthropic's plugin directory: add a plugin
  README that describes the six skills, every bundled script, memory and data
  handling, and a 512×512 listing icon at `.claude-plugin/icon.png`.
- Generate both files from the reviewed `modules/ceo-ai-plugin` source. The
  plugin builder refuses extra or missing listing files and a non-PNG icon.
- In the native package prepared for the directory, CEO and Writer use
  conversation-local guidance. Existing external memory stores are left alone.
  Video Editor reviews supplied footage and uses local FFmpeg for editing.

## 0.10.0 - 2026-11-10

- Add the native `ceo-ai:video-editor` skill for reviewing footage, deciding
  whether to reshoot, and preparing or editing a video with available tools.
- Review sound, lighting, framing and delivery against the footage. Use
  timecoded cut plans, editable revisions and short previews for feedback.
- Route editing, graphics and captions through available FFmpeg, HyperFrames,
  Remotion and transcription tools. Check what can run before starting an edit.
- Add Video Editor guides and fictional examples in English, Russian and
  Simplified Chinese. Update the native plugin through its existing manager
  and start a new chat to select the skill. Project/APM installs provide CEO.

## 0.9.1 - 2026-10-30

- Apply Writer-informed conversation defaults to all five skills: direct,
  natural explanations, consistent address, ordinary punctuation and useful
  questions, progress updates and results. Each skill stays self-contained.
- Keep internal instructions and new acceptance guidance in English. Responses
  follow the user's language and requested tone, depth and format.
- Preserve required evidence, uncertainty, risk explanations, informed consent
  and skill-specific output contracts when making dialogue more concise.
- Refine three Russian phrases in the public Security example and align the
  opening question in the full dialogue. Refresh current installation versions.
- Add synthetic conversation scenarios. They do not establish native invocation
  or reliable behavior across models and contexts.

## 0.9.0 - 2026-10-30

- Rename the native `ceo-ai:security-scan` skill to `ceo-ai:security`. Add
  target-specific methods for code, web/API/mobile, configuration, infrastructure,
  AI systems and skill packages using available authorized tools.
- Require informed approval of bounded active tests: explain purpose, concrete
  actions, possible harm, safer alternatives, limits and stop/recovery rules.
  Separate evidence from hypotheses and report untested areas.
- Add original guidance informed by NIST, PTES, OWASP, CIS and CVSS. Keep the
  existing SkillSpector adapter unchanged as an optional skill-package-only route;
  ordinary assistant-led audits do not require Docker.
- Allow CEO-coordinated independent native-subagent review when Claude is
  unavailable, within applicable user and host restrictions. Do not claim that
  instruction-only reviewer limits are technical isolation.
- Update the website, documentation and fictional examples in English, Russian
  and Simplified Chinese. Add guarded package migration and behavioral scenarios.
- Migration: update the combined `ceo-ai` plugin through its existing manager,
  start a new chat and select `ceo-ai:security`. Existing skill-scan prompts must
  use the new name. Project/APM installations still provide only the core skill.
  Do not manually rename cached plugin folders.
- Strengthen Writer's professional editing workflow for product copy, business,
  technical and personal writing. Add bilingual examples and review exercises;
  use Wikipedia's style observations as editorial prompts, not an AI detector.
  Keep factual limits, user voice and opt-in memory unchanged.

## 0.8.0

- Support builtin security indexing on native Windows with fixed local NTFS.
  Reject unsupported paths and retain bounded reads and handle-based cache writes.
  Add native Windows CI coverage on Python 3.10 and 3.12.
- Guide optional Docker scan preparation through a ready-to-copy request.
  The agent checks compatibility, prepares the pinned image and runs a smoke test.
  The reviewed recipe remains ARM64 macOS/Linux only.
- Align the website and documentation in English, Russian and Simplified Chinese.
- Prefer periods over semicolons in Writer narrative text.

## 0.7.0

- Check existing implementation and suitable components before the first technical
  recommendation. Resolve material evidence gaps with official sources, explain
  the choice and label assumptions. Add eight behavioral acceptance scenarios;
  these are specifications, not a completed model benchmark.

- Combine CEO, Writer and Security Scan into one native `ceo-ai` plugin.
  Docker remains necessary only for an explicit deep scan; memory stays opt-in.

- Present included Writer and optional Security Scan beside website installation in three languages.
- Replace the README banner with the supplied optimized PNG.

- Add `writer-how-me` for writing in the user's voice, plain keyboard punctuation
  and optional correction-based preferences through existing private memory.
  Ship it as `ceo-ai:writer` inside the single native CEO AI plugin.
  No personal profile, additional service or background learning is shipped.

- Add three-language first-scan walkthroughs, a pinned optional Docker image
  recipe and fictional dialogue showing how assumptions become testable plans.
  Simplify website copy and link the complete walkthroughs.

- Make builtin security indexing prominent on the website and in all three
  READMEs, with explicit scope, platform requirements and advisory limits.
- Treat proposed solutions as hypotheses about desired outcomes. Require
  applicable established practices and authoritative primary evidence for
  consequential recommendations, distinguish unknowns and respect informed choice.

## 0.6.0

- Add local static security observations during skill and agent indexing, with
  separate findings, capability tiers, coverage and unverified trust. Core uses
  only Python standard-library analysis; no Docker, LLM or external API calls.
- Preserve partial results for oversized resources and add bounded, explicitly
  approved alias roots and native TOML agent declarations.
- Ship `ceo-ai-security` as a separate opt-in plugin with one `security-scan`
  skill. Local deep scans require POSIX, Docker and a separately prepared
  immutable NVIDIA SkillSpector image; the plugin installs none of these.
- Keep scanner output advisory and incomplete coverage visible. No cloud
  service, paid API client or subscription is implemented.
- Publish synthetic scanner comparisons, regression tests and aligned English,
  Russian and Simplified Chinese installation and website guidance.


## 0.5.0

- Add optional project lessons, reusable design patterns and user preferences.
  Memory starts off, announces saves and supports view, correction, deletion and
  disabling. Private SQLite storage remains outside repositories and plugins.
- Check existing solutions and relevant documented practices before new designs.
- Validate consent, scope isolation, stale records, revision conflicts and storage
  boundaries. Reject private additions across all bundle publication routes.
- Add memory guidance in English, Russian and Simplified Chinese.
- Keep the site header visible on scroll and fix the single-pass workflow signal.
- Use shared SVG geometry, a header pulse and accessible icon-only player controls.


- Use a permanent `main` link for installation instructions. Resolve the latest
  stable release at installation time and record its exact tag and commit.

## 0.4.0

- Add a shared skills-only plugin for Codex and Claude Code, with separate
  marketplace catalogs and a deterministic build from the existing APM skill.
- Verify the publication allowlist, cached payload, version consistency and
  isolation from native agent, hook and MCP registration.
- Document native installation, update, removal and migration in English,
  Russian and Simplified Chinese. Preserve the project installer for Cursor.
- Test both native managers on macOS. Host discovery passed; model invocation
  remains unverified because the available sessions could not run the test.

## 0.3.0

- Support the default project installer on native Windows. Validate portable
  paths and test junction rejection, byte locking, Unicode paths and recovery.
- Add a three-language GitHub Pages site with readable text, a pausable workflow
  animation, six profession scenarios, tool selection and an installation message.
- Add illustrated website links, author contacts, installation help and migration
  guidance in English, Russian and Simplified Chinese.
- Add contribution guidelines and private vulnerability reporting instructions.
- Check file installation, updates, removal, conflicts and recovery on Windows,
  Linux and macOS. Check package integrity and documentation links in CI.

Native app invocation and model behavior remain unverified. APM 0.31.0 was tested
on macOS with CEO AI 0.2.0; that optional check has not been rerun for 0.3.0.

## 0.2.0

- Ship one self-contained `ceo-ai` skill for project installation.
- Add installation through an AI agent and an optional Microsoft APM package.
- Add checks that preserve unmanaged folders and locally edited installations,
  and recovery for interrupted local-installer updates.
- Replace manual setup instructions with English, Russian and Simplified
  Chinese quick starts.

The original `$ceo` and `/ceo` manual installation needs an explicit migration;
see [the help guide](docs/HELP.md#moving-from-the-original-manual-installation).
The release was checked using macOS fixture projects for Codex, Claude Code
and Cursor, including APM 0.31.0. Native app invocation and native Windows
installation were not verified. Native Windows path handling needs further work.

## 0.1.0

Initial public extraction of CEO workflows, supporting guides, role prompts
and verification tools. Installation required manually copying several skills.
