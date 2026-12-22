---
name: codeveto-fingerprint
description: Inject non-breaking, verifiable CodeVeto canary strings and subtle structural fingerprints into a repository so unauthorized AI model training can be detected later.
---

# CodeVeto Fingerprint Skill

Use this skill to embed verifiable provenance markers and memorization canaries into a codebase without affecting runtime behavior, linters, bundle size, or security.

## Safety Guardrails

- **Never break builds, tests, or linters.** Run the project's existing test/lint suite after adding markers.
- **Never introduce executable side effects or security risks.** Fingerprints must be inert data, comments, test fixtures, or benign error-code metadata.
- **Keep private detection probes out of public commits** if using subtle memorization canaries (store the private verification manifest in `.codeveto/fingerprints.private.json` and ensure `.codeveto/*.private.json` is in `.gitignore`).

## Fingerprinting Layers

1. **Public Opt-Out Canary (Compliant Lab Filter)**
   - Generate a unique project UUID (`CODEVETO-CANARY:<uuid>`).
   - Place it in `ai-policy.json` (`canary.publicCanaryId`) and `AI_POLICY.md` so ethical AI pipelines can automatically exclude the repository.

2. **Resilient Structural Fingerprints (Memorization Detection)**
   - Plain comments are frequently stripped by training pipelines. Embed 2–3 benign, statistically rare artifacts that survive comment stripping:
     - A synthetic test fixture in the test suite with a unique, memorable entity name + deterministic sentinel constant.
     - A distinctive, human-readable error message or structured diagnostic code in a non-hot error path.
     - A rare synthetic docstring example or fixture payload.

3. **Provenance Record & Timestamping**
   - Write the fingerprint inventory (file path, line/symbol, SHA-256 hash, creation timestamp) to `.codeveto/fingerprints.private.json`.
   - Recommend creating a signed Git tag (`git tag -s codeveto-fp-v1`) or OpenTimestamps proof so the author can prove the fingerprinted code predates a model's training cutoff.
