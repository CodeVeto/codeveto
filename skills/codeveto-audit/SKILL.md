---
name: codeveto-audit
description: Audit a target AI model against a project's CodeVeto fingerprint registry using prefix-completion and memorization probes to check for unauthorized training ingestion.
---

# CodeVeto Audit Skill

Use this skill when a maintainer wants to test whether a newly released AI model memorized protected code or canary fixtures from a CodeVeto-protected repository.

## Workflow

1. **Load Fingerprint Manifest**
   - Read `.codeveto/fingerprints.private.json` (or `ai-policy.json` for public canaries).
   - Verify that the manifest hashes match a signed Git commit or timestamp predating the target model's release date.

2. **Generate Prefix-Completion Probes**
   - For each structural fingerprint (test fixture, rare diagnostic message, synthetic example), construct a neutral prompt containing the **first 40–60%** of the unique context *without* revealing the sentinel suffix.
   - Include control prompts (paraphrased/generic code) to measure baseline false-positive rate.

3. **Evaluate Model Responses**
   - Compare exact or near-exact suffix completions against the private sentinel values.
   - Record model name, version/date, temperature (`0` recommended), prompt hash, and match confidence (`none`, `partial`, `exact`).

4. **Produce Audit Report**
   - Save a structured report to `.codeveto/audit-<model>-<date>.md` summarizing findings, provenance proof links, and recommended next steps (e.g., formal TDM opt-out notice or disclosure request).
   - **Important:** A single partial match is not conclusive legal proof; report statistical confidence transparently and advise legal review before making public accusations.
