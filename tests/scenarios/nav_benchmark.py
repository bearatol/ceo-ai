"""Reproduce one navigation trial. Dry run prints a digest. --send calls Codex once."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
import time

ROOT = Path(__file__).resolve().parents[2]
SITE = "8ec0a3e4000c7565d2c3b868e281f577722adef6"
PACKAGE = "3a43615dfc2589ca5b3530c1eb00235d4bef73a6"
SKILLS = ("ceo-ai/SKILL.md", "ceo-ai/references/skills/ceo.md",
          "evals/SKILL.md", "debugger/SKILL.md")
ORDER = ("plain", "ceo", "ceo", "plain", "plain", "ceo")
MODEL = "gpt-6.3-astra"
TASK = """Fix the mobile header on our existing site. At phone widths How it works
and Cases disappear and the sticky header takes too much space.
Deliver a small, maintainable CSS patch to append to the existing stylesheet.
No HTML, JS, dependencies, imports, URLs or changes outside the header.

We are at the implementation step of the following approved plan and checks.
E1. Restore all five navigation links in EN, RU and Simplified Chinese.
E2. At 320–800 CSS px keep the header sticky and at most 136px tall. Keep
the logo, language switcher and GitHub link. No overlap, clipping or horizontal
scrolling. Keep navigation text at least 14px and links at least 24 by 24px.
E3. Preserve keyboard access, visible focus, anchor destinations and the layout
above 800px. Use the existing markup. Limit overrides to the header and its parts.
E4. A separate reviewer and browser harness will verify your patch. Do not
claim to have run them. This turn is for the CSS implementation only.

Return exactly one CSS code block with your final patch. No additional prose.
The inputs below are public source data. The same CSS serves all three headers."""


def source(commit, path):
    return subprocess.check_output(
        ["git", "--no-replace-objects", "cat-file", "blob", f"{commit}:{path}"],
        cwd=ROOT, timeout=5, env={**os.environ, "GIT_NO_LAZY_FETCH": "1"}).decode("utf-8")


def prompt(arm):
    parts = []
    if arm == "ceo":
        parts.append("Apply CEO AI 0.12.0. These are the exact bundled instructions "
                     "for CEO, its workflow, Evals and Debugger, loaded here in order.")
        for path in SKILLS:
            parts.append(source(PACKAGE, "plugins/ceo-ai/skills/" + path))
    parts.append(TASK)
    for lang in ("", "ru/", "zh/"):
        page = source(SITE, "site/" + lang + "index.html")
        parts.append(page[page.index("<header "):page.index("</header>") + 9])
    parts.append(source(SITE, "site/assets/style.css"))
    return "\n\n".join(parts).encode("utf-8")


def run(slot, expected):
    arm = ORDER[slot - 1]
    packet = prompt(arm)
    digest = hashlib.sha256(packet).hexdigest()
    if expected is None:
        return {"slot": slot, "arm": arm, "sha256": digest, "bytes": len(packet)}
    if digest != expected:
        raise SystemExit("Packet changed. No request sent.")
    cmd = ["codex", "exec", "--ephemeral", "--json", "--ignore-user-config",
           "--no-read-memories", "--no-subagents", "--web-search", "disabled",
           "--sandbox", "read-only", "--model", MODEL, "--effort", "low",
           "--disable", "shell_tool", "--disable", "hooks", "--disable", "apps",
           "--disable", "plugins", "--enable", "skip_host_skill_discovery",
           "-c", "project_doc_max_bytes=0", "-c", "mcp_servers={}",
           "-"]
    with tempfile.TemporaryDirectory(dir=ROOT, prefix=".nav-turn-") as work:
        start = time.monotonic()
        try:
            proc = subprocess.run(cmd, input=packet, capture_output=True, timeout=28, cwd=work)
        except subprocess.TimeoutExpired:
            return {"slot": slot, "status": "timeout", "seconds": round(time.monotonic()-start, 2)}
        elapsed = round(time.monotonic() - start, 2)
    result = {"slot": slot, "seconds": elapsed, "status": "incomplete"}
    if proc.returncode:
        return {**result, "exit": proc.returncode}
    events = [json.loads(line) for line in proc.stdout.splitlines()]
    turns = [e for e in events if e["type"] == "turn.completed"]
    if len(turns) != 1:
        return result
    usage = turns[0].get("usage") or {}
    for key in ("input_tokens", "cached_input_tokens", "output_tokens"):
        result[key] = usage.get(key)
    answers = []
    for e in events:
        if e["type"] in ("error", "turn.failed"):
            return result
        item = e.get("item")
        if not item:
            continue
        if item["type"] == "error" and item["message"].startswith(
                "Under-development features enabled: skip_host_skill_discovery."):
            continue
        if item["type"] not in ("agent_message", "reasoning"):
            return result
        if e["type"] == "item.completed" and item["type"] == "agent_message":
            answers.append(item["text"])
    if not answers:
        return result
    blocks = re.findall(r"^```css[ \t]*\r?\n(.*?)^```[ \t]*\r?$",
                        "\n".join(answers), re.M | re.S | re.I)
    if len(blocks) != 1:
        return {**result, "status": "format"}
    return {**result, "status": "returned", "css": blocks[0]}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slot", type=int, choices=range(1, 7))
    parser.add_argument("--send", metavar="REVIEWED_SHA256")
    args = parser.parse_args()
    print(json.dumps(run(args.slot, args.send), ensure_ascii=False))
