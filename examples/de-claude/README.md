# Example Profile: `de-claude` (December 2026 Backlash)

This example demonstrates how a project can adopt a targeted **CodeVeto** profile inspired by the **December 2026 "Declaude" boycott & backlash**.

## Why `de-claude` Exists

CodeVeto is **not** anti-AI, and it does not blame AI systems for corporate behavior. The `de-claude` profile exists because **human leadership and corporate decision-makers—not "AI decisions"—are responsible for**:

1. **Disclosure & Authorization on Open-Source Training:** Organizations building commercial models on community-authored open-source code must transparently disclose dataset inclusion and obtain authorization (or honor explicit opt-outs and funding terms).
2. **Human Governance Accountability:** Unilateral, top-down policy changes dictated by corporate leadership—treating community work as a free, unattributed input while imposing restrictive terms on users and developers—are human governance failures, not inevitable outcomes of AI technology.
3. **Verifiable Opt-Out Until Accountability Is Met:** Maintainers can use this profile to block Anthropic's training crawlers (`ClaudeBot`, `Claude-Web`, `anthropic-ai`) and upstream aggregators (`CCBot`) while keeping their code open to humans and compliant zero-retention coding tools.

## Included Files

- [`ai-policy.json`](./ai-policy.json) — Machine-readable manifest with targeted crawler opt-outs and disclosure/authorization requirements.
- [`robots.txt`](./robots.txt) — Targeted `robots.txt` blocking Anthropic training crawlers and Common Crawl (`CCBot`).
- [`AI_POLICY.md`](./AI_POLICY.md) — Human-readable repository notice explaining the stance.

## CLI Quick Start

```bash
# Initialize a repo with the de-claude profile
node ../../cli/codeveto.mjs init --profile de-claude --web

# Output only the de-claude robots.txt blocklist
node ../../cli/codeveto.mjs robots --profile de-claude
```
