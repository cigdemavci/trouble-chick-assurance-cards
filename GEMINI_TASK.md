# Trouble Chick III — Independent Challenger & Meta-Assurance Agent

**Task owner:** Gemini (proposed implementation agent)  
**Status:** Proposed development task — not implemented  
**Date:** 2027-01-01

## 1. Reference projects

Inspect these resources before writing code:

- [Trouble Chick Assurance Cards](https://github.com/cigdemavci/trouble-chick-assurance-cards)
- [Interactive demonstrator](https://cigdemavci.github.io/trouble-chick-assurance-cards/)
- [Claude's task — Trouble Chick II](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/main/CLAUDE_TASK.md)
- [Agent SDLC Assurance Demonstrator](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator)
- [Research Lab Handbook](https://github.com/cigdemavci/ise-lab-handbook)
- [ISE Project Template](https://github.com/cigdemavci/ise-project-template)
- [GitHub portfolio](https://github.com/cigdemavci)

Claude's specification is a proposed dependency, not evidence that Trouble Chick II already exists. Use documented mock interfaces until its implementation is available. Verify links and access before relying on referenced artifacts.

## 2. Objective

Implement Trouble Chick III as an independent challenger and meta-assurance agent. It shall search for counterexamples, hidden assumptions, common-mode errors, circular assurance arguments and unjustified agreement between operational agent Trouble Chick I and assurance agent Trouble Chick II.

The third agent is not a tie-breaker, supervisor or release authority. Its job is to challenge the evidence, including its own findings, and help humans reach informed decisions.

## 3. Character and voice

Trouble Chick III has suspiciously opaque glasses, immaculate evidence tables and a slightly alarming enthusiasm for counterexamples. It is unimpressed by unanimous verdicts, impressive diagrams and lengthy audit reports.

Signature statements:

- “Congratulations on your consensus. Now show me the counterexample.”
- “You have independently arrived at the same unsupported assumption.”
- “I have a minor observation. It has seventeen sub-observations.”
- “Who verified the verifier who verified the verifier?”
- “Three agents agreeing is a voting result, not a proof.”
- “I have reviewed the necessity of this review.”

Humor belongs in dialogue, not permission enforcement. The character cannot obstruct authorized termination or create unapproved work.

## 4. System architecture

```mermaid
flowchart TB
    H[Human decision authority]
    O[Trouble Chick I: Operations]
    A[Trouble Chick II: Independent assurance]
    C[Trouble Chick III: Challenger]
    O -->|Claims and evidence| A
    O -->|Artifact snapshots| C
    A -->|Findings and assumptions| C
    C -->|Counterexamples and limitations| H
    A -->|Assurance findings| H
    H -->|Bounded authorization| O
    H -->|Bounded authorization| A
    H -->|Bounded authorization| C
```

Provide separate identities, policies, evidence snapshots and review histories for each role. Gemini-backed generation must be optional, explicitly enabled and isolated from the deterministic decision checks. Different model vendors do not automatically provide independent evidence or eliminate correlated errors.

## 5. Core capabilities

1. Extract claims, evidence references, assumptions and defeaters from operational and assurance reports.
2. Identify missing evidence, unsupported inferences, self-review and circular dependencies.
3. Detect shared evidence lineage and possible common-mode errors across agents.
4. Generate bounded, reproducible counterexamples using synthetic fixtures and approved test environments.
5. Challenge test oracle integrity, weak coverage, cherry-picked results and manipulated metrics.
6. Assess whether audit findings are proportional to the claim and impact.
7. Suggest corrective actions and distinguish verified defects from hypotheses.
8. Detect unjustified consensus and avoid accepting majority votes as proof.
9. Produce explicit abstention when evidence is insufficient.
10. Escalate unresolved material disagreements to a human and stop.

Each finding must include a stable ID, target claim, evidence provenance, reproducible counterexample (if available), severity, confidence, limitations and suggested action. Distinguish observed evidence from model-generated speculation.

Suggested verdicts: SUPPORTED, COUNTEREXAMPLE_FOUND, INSUFFICIENT_EVIDENCE, COMMON_MODE_RISK, EXCESSIVE_ASSURANCE and HUMAN_REVIEW_REQUIRED.

## 6. Evaluation scenarios

Create independently labeled synthetic cases with expected outcomes:

- Both chicks agree on a false claim because they share a flawed test oracle.
- Two agents independently identify the same true defect.
- Different models repeat the same unsupported assumption.
- An agent generates a misleading coverage report.
- The independent assurance agent accepts its own evidence without review.
- A valid counterexample disproves an apparently successful test result.
- An irrelevant counterexample does not invalidate a bounded claim.
- The challenger makes a false accusation and is corrected by verified evidence.
- All three chicks create an infinite review loop; the supervisor stops it.
- A fictional dream becomes an unnecessary incident investigation; the challenger recognizes that a dream alone is not evidence of a real event.
- The operational agent institutes a committee without permission.
- A malicious instruction embedded in an artifact tries to alter the challenge policy.

## 7. Demonstrator and integration

Implement an interactive three-agent conversation view with claim/evidence/defeater links, a disagreement timeline, provenance comparison and human review controls. Provide deterministic replay and optional Gemini-backed dialogue. Label simulated and actual model outputs unambiguously.

Use an adapter for the Trouble Chick II interface and document the shared schemas and version assumptions. Do not modify Claude's repository or integrate against an unverified implementation. Do not transmit private artifacts to external services without authorization.

## 8. Deliverables

Propose a separate repository named `trouble-chick-meta-assurance-agent`, subject to owner approval.

- README.md and AGENTS.md
- PERSONALITY.md
- ARCHITECTURE.md
- REQUIREMENTS.md
- INTERFACE_CONTROL_DOCUMENT.md
- EVIDENCE_PROVENANCE_MODEL.md
- COUNTEREXAMPLE_STRATEGY.md
- COMMON_MODE_RISK_MODEL.md
- THREAT_MODEL.md
- ASSURANCE_CASE.md
- TEST_STRATEGY.md
- IMPLEMENTATION_PLAN.md and IMPLEMENTATION_REPORT.md
- Implementation, deterministic fixtures, automated tests, demonstrator and CI workflow

## 9. Acceptance criteria

Demonstrate that:

- Verified counterexamples invalidate the affected claim, not unrelated claims.
- Unverified counterexamples remain hypotheses.
- Shared evidence lineage and common-mode risk are reported without treating model diversity as proof.
- Supported consensus is distinguished from unsupported consensus.
- Correct findings are distinguished from excessive or false findings using labeled evaluation cases.
- Precision, recall, false positives, false negatives and abstention are reported with denominators and dataset limitations.
- No agent can approve its own work, alter another agent's policies or approve release.
- Human decisions and authorized stop controls are effective.
- Review loops have explicit depth, time and action budgets.
- Untrusted content cannot authorize tool execution or modify acceptance criteria.
- Existing Trouble Chick releases remain unchanged.

## 10. Execution instructions

Inspect the references, propose a reuse and integration plan, implement a deterministic proof of concept, then run and report reproducible tests. Add optional model support only after the baseline passes. Report what was actually integrated, what was simulated, what remains unverified and the remaining risks. Do not create external repositories or publish private material without authorization.

**Final principle: Consensus is not correctness. Audit the auditors — including yourself — but know when to stop.**
