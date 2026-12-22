# CodeVeto — Modular Toolkit

<p align="center">
  <img src="./assets/icon.png" alt="CodeVeto Icon" width="128" height="128" />
</p>

**CodeVeto** is a modular, vendor-neutral toolkit that helps developers and open-source maintainers protect human-authored work from unauthorized commercial AI training, while still allowing ethical research, transparent attribution, and zero-retention coding assistance ("vibe coding").

> Read [**`ORIGINS.md`**](./ORIGINS.md) for the story behind CodeVeto, the December 2026 "Declaude" incident, and the project's founding reflections.

---

## Modules

| Module | Directory | Description |
| :--- | :--- | :--- |
| **Licenses** | [`licenses/`](./licenses/) | Standalone CodeVeto ("X") licenses (`CV-NO-TRAIN-1.0`, `CV-OPEN-AI-1.0`, `CV-ATTR-FUND-1.0`, `CV-NC-AI-1.0`) plus a modular AI Training Rider addendum for MIT/Apache/GPL repos. |
| **Crawlers** | [`crawlers/`](./crawlers/) | Versioned JSON registry of AI training & scraping user-agents and a ready-to-use `robots.txt`. |
| **Policies** | [`policies/`](./policies/) | Machine-readable `ai-policy.json` schema, W3C `tdmrep.json`, `AI_POLICY.md`, and web server HTTP header templates. |
| **Skills** | [`skills/`](./skills/) | Reusable AI agent skills to initialize policies, inject non-breaking code fingerprints/canaries, and audit new models. |
| **Examples** | [`examples/`](./examples/de-claude/) | Real-world targeted profiles, including [`de-claude`](./examples/de-claude/) (December 2026 backlash). |
| **CLI** | [`cli/`](./cli/) | Zero-dependency Node.js CLI (`codeveto.mjs`) for automated setup, crawler updates, and canary generation. |

---

## License Series Overview

> **Transparency Note:** Because CodeVeto licenses restrict AI training or require attribution/openness from AI model builders, they are **Human-First Source-Available / Fair-AI licenses**, not OSI-approved Open Source licenses. For human developers, use remains open and frictionless.

| ID | AI Training | Commercial AI | Vibe Coding (Zero-Retention API) | Special Requirement |
| :--- | :--- | :--- | :--- | :--- |
| `CV-NO-TRAIN-1.0` | Forbidden | Forbidden | Permitted | No training, fine-tuning, or distillation |
| `CV-OPEN-AI-1.0` | Conditional | Conditional | Permitted | Resulting model weights & training data must be open |
| `CV-ATTR-FUND-1.0` | Conditional | Conditional | Permitted | Public disclosure, attribution & sponsorship/donation |
| `CV-NC-AI-1.0` | Non-commercial only | Forbidden | Permitted | Academic / non-profit AI research only |
| `CV-RIDER-1.0` | Configurable | Configurable | Permitted | Attaches to MIT, Apache-2.0, BSD, or GPL |

---

## Quick Usage (CLI)

```bash
# Initialize CodeVeto files in the current repository
node cli/codeveto.mjs init --license CV-NO-TRAIN-1.0

# Regenerate robots.txt from crawlers/ai-crawlers.json
node cli/codeveto.mjs robots --out ./robots.txt

# Generate a deterministic canary fingerprint manifest
node cli/codeveto.mjs fingerprint --project my-repo
```

## AI Assistance Disclosure (Optional Announcement)

CodeVeto encourages **mutual transparency**: just as we ask AI providers to disclose training data and respect licenses, authors who wish to acknowledge AI assistance in their work can include an optional `aiAssistanceDisclosure` block in `ai-policy.json` (or pass `--ai-assist "Gemini Neon"` in the CLI).

> **Disclosure:** This project was built with the assistance of **Gemini Neon** under human direction.

## License & Legal Notice

This repository is licensed under **`CV-NO-TRAIN-1.0`** — see [`LICENSE`](./LICENSE) and [`ai-policy.json`](./ai-policy.json). Maintained under the [CodeVeto](https://github.com/CodeVeto) GitHub organization.

CodeVeto license drafts and policy templates are provided for informational and standardization purposes and do not constitute formal legal advice. Consult qualified IP counsel before enforcing license terms in commercial disputes.
