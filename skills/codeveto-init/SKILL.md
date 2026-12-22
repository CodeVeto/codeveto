---
name: codeveto-init
description: Initialize CodeVeto AI-training protection in a repository by configuring a CodeVeto license or AI Training Rider, generating ai-policy.json, AI_POLICY.md, robots.txt, and .well-known/tdmrep.json.
---

# CodeVeto Init Skill

Use this skill when a user wants to add CodeVeto licensing, AI crawler opt-out rules, and TDM reservation manifests to an existing or new repository.

## Workflow

1. **Inspect the repository**
   - Check whether a `LICENSE` or `LICENSE.md` file already exists.
   - Check whether the repository hosts web assets (e.g., `public/`, `docs/`, `static/`, or GitHub Pages root) where `robots.txt` and `.well-known/tdmrep.json` should be placed.

2. **Confirm license tier with the user**
   - `CV-NO-TRAIN-1.0` — Forbid all AI training (permits zero-retention vibe coding).
   - `CV-OPEN-AI-1.0` — Allow AI training only for open-weight models with dataset disclosure.
   - `CV-ATTR-FUND-1.0` — Require public attribution and active sponsorship/donation from commercial AI trainers.
   - `CV-NC-AI-1.0` — Allow non-commercial/academic AI research only.
   - `CV-RIDER-1.0` — Keep the existing MIT/Apache/BSD/GPL `LICENSE` and add `LICENSE-AI.md` as a rider.

3. **Generate standard files**
   - Write `ai-policy.json` at the repository root conforming to `codeveto/policies/ai-policy.schema.json`.
   - Write `AI_POLICY.md` summarizing human-readable terms, TDM Art. 4(3) opt-out, and zero-retention vibe-coding rules.
   - If the project publishes web pages or documentation, generate `robots.txt` (from `codeveto/crawlers/ai-crawlers.json`) and `.well-known/tdmrep.json`.
   - Optionally add a CodeVeto badge and policy link to `README.md`.

4. **Verify**
   - Validate that `ai-policy.json` is valid JSON and matches the user's chosen tier.
   - Never overwrite an existing `LICENSE` without explicit user confirmation.
