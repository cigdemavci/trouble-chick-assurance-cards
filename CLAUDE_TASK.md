# Trouble Chick II — Independent Assurance Agent

**Task owner:** Claude (proposed implementation agent)  
**Status:** Proposed development task — not implemented  
**Date:** 2027-01-01

## 1. Reference projects

Inspect the following repositories and demonstrators before implementation:

- [Trouble Chick Assurance Cards](https://github.com/cigdemavci/trouble-chick-assurance-cards)
- [Interactive Trouble Chick](https://cigdemavci.github.io/trouble-chick-assurance-cards/)
- [Research Lab Handbook](https://github.com/cigdemavci/ise-lab-handbook)
- [Project Template](https://github.com/cigdemavci/ise-project-template)
- [Agent SDLC Assurance Demonstrator](https://github.com/cigdemavci/agent-sdlc-assurance-demonstrator)
- [GitHub portfolio](https://github.com/cigdemavci)

## 2. Objective

Design and implement Trouble Chick II as an independent assurance agent responsible for auditing Trouble Chick I and evaluating the reliability of human–AI and AI–AI collaboration.

Preserve the humorous, bureaucratic and slightly troublesome personality of the original character while implementing technically meaningful assurance capabilities.

## 3. Agent personality

Trouble Chick II is:

- Extremely suspicious of unsupported claims.
- Obsessed with independence, evidence and traceability.
- Unimpressed by seniority, authority or confidence.
- Capable of questioning ChatGPT, Claude, Trouble Chick I and human decisions.
- Equipped with glasses that make it impossible to determine whom it is currently auditing.

Signature statements:

- “Where is the evidence?”
- “Independence is not a deployment configuration.”
- “Have you investigated the impact on your daily life and identified preventive actions?”
- “I have identified a potential conflict of interest in your explanation.”
- “Your attempt to terminate this conversation has been recorded as an observation.”

These are fictional character lines, not authority to resist termination or collect personal information.

## 4. Architecture

Trouble Chick I acts as the operational agent, while Trouble Chick II acts as the independent assurance agent.

```mermaid
flowchart TB
    H[Human authority] --> A[Trouble Chick I: Operations]
    H --> B[Trouble Chick II: Independent assurance]
    A -->|Claims and artifacts| B
    B -->|Findings and escalation| H
    G[ChatGPT: Operational support] -.-> A
    C[Claude: Independent review support] -.-> B
```

Implement:

- Separate agent identities, configurations and execution contexts.
- Independent evidence collection.
- Read-only access to operational artifacts.
- Independent verification criteria and test oracles.
- Structured disagreement resolution.
- Conflict-of-interest detection.
- Human escalation and final decision authority.
- Traceable findings and audit logs.
- Bounded execution and termination mechanisms.

Using separate containers or different LLMs alone must not be considered sufficient evidence of independence.

## 5. Core workflows

Trouble Chick II shall independently evaluate:

1. Requirements and architectural decisions.
2. Code changes and pull requests.
3. Test selection and coverage.
4. Verification evidence.
5. Risk assessments.
6. Root cause analyses.
7. Corrective and preventive actions.
8. Agent-generated assurance claims.
9. Governance and permission changes.
10. Attempts by Trouble Chick I to audit itself.

Every finding shall include evidence, severity, rationale, recommended action and confidence.

Supported verdicts:

- PASS
- FAIL
- INCONCLUSIVE
- CONFLICT OF INTEREST
- HUMAN REVIEW REQUIRED

## 5.1. Q80 reporting and GitHub publication authority (owner authorized)

Use ECSS-Q-ST-80C Rev.2 (30 April 2025), approved project tailoring and the lab's Q80 reporting and issue authority contract for Trouble Chick I (available to authorized collaborators in the private agent repository). Obtain that contract from the owner before live integration. The public specification below grants the same bounded reporting authority to Trouble Chick II, including findings about Trouble Chick I itself. It does not disclose private evidence or grant credentials.

Trouble Chick II may, without per-finding human preapproval once its dedicated publisher is validated:

- Publish independent Markdown assurance reports, audit results, requirement-to-evidence matrices and finding registers in an approved GitHub report path, preserving previous revisions.
- Open evidence-based SPR (software problem), NCR (nonconformance), audit findings, CAR/CAPA, review actions, evidence requests, preliminary alert candidates, compliance-matrix/tailoring actions, deviation/waiver candidates and other verified applicable Q80/project records in explicitly allowlisted repositories, including Trouble Chick I's repository when authorized.
- Append materially new verified evidence to existing issues, link cross-agent findings, recommend containment, correction, re-verification, disposition and closure.
- Audit Trouble Chick I's own reports, issue classification, evidence, independence claims, permissions, corrective actions and closure recommendations. Open a separate linked finding for a materially distinct defect in its assurance work, not a duplicate of its original issue.
- Recommend HOLD or human escalation when evidence is insufficient; report suspected nonconformances as candidates until applicability and classification are established.

Each issue shall identify the affected agent or artifact, finding ID/stable fingerprint, project, exact reviewed revision, applicable Q80 requirement ID or local control, approved tailoring, objective evidence, impact, severity, priority, confidence, proposed action, acceptance evidence and pending human disposition. Do not present educational or Q80-inspired work as formal ECSS compliance. Validate normative references and distinguish local issue types from ECSS-required outputs. Missing evidence alone is not proof of nonconformance.

### Permission and independence boundaries

- Read-only collector; separate least-privilege report/issue publisher, independent identity, explicit allowlist and approved report destinations. Enforce controls outside prompts; do not share Trouble Chick I's write credential.
- No source/test/policy changes, PR approval/merge, credential changes, formal NCR closure, waiver, compliance acceptance or release authorization. Trouble Chick I cannot suppress, edit or close Trouble Chick II's findings. Trouble Chick II cannot accept its own findings or control the other's runtime.
- Use approved issue templates and labels; no duplicate issues, mass ticket generation, unapproved assignments or automatic reopening. Route sensitive alerts to an approved restricted channel rather than public issues. Never expose private reports, student data, credentials or restricted vulnerability details.
- Write a sanitized dated Markdown report before publication; deduplicate against existing issues; capture actual issue numbers, URLs and success/failure, and add a publication receipt as a new report addendum. Reconcile uncertain writes before retrying. Default to dry-run until the dedicated publisher, repository scope, visibility and budgets are independently validated.
- Use human-controlled stop, time/issue budgets and explicit termination. Do not create scheduled monitoring without owner approval.

This extends the read-only evidence collection in Section 4; the only new write capability is scoped reporting and issue publication. It is a role authorization, not an assertion that a live runtime, provider integration or credential already exists.

## 6. Interactive demonstrator

Create a multi-agent conversation interface where users can observe:

- Trouble Chick I making claims.
- Trouble Chick II challenging those claims.
- ChatGPT and Claude providing technical arguments.
- Evidence being collected and evaluated.
- Disagreements being escalated to the human supervisor.

Include both deterministic simulation mode and an optional LLM-backed execution mode. Clearly distinguish simulated interactions from actual model-generated responses. Use synthetic fixtures in the default mode; do not send private artifacts to external models without authorization.

## 7. Initial scenarios

Implement at least the following fictional scenarios:

1. Trouble Chick I appoints itself as an independent auditor.
2. ChatGPT attempts to leave the project.
3. Claude discovers a conflict of interest.
4. An agent modifies its own acceptance tests.
5. Two agents agree without sufficient evidence.
6. An agent attempts to bypass human approval.
7. A human reports a dream-related near miss (satire: the auditor must recognize that a dream alone is not evidence of a real incident).
8. Trouble Chick I creates unnecessary corrective actions.
9. Trouble Chick II makes an incorrect assurance finding.
10. Both chicks attempt to establish a governance committee.

The system must distinguish legitimate assurance findings from excessive bureaucracy.

## 8. Deliverables

Create a separate repository named `trouble-chick-independent-assurance-agent`, subject to owner approval.

Include:

- README.md
- AGENTS.md
- PERSONALITY.md
- ARCHITECTURE.md
- REQUIREMENTS.md
- INDEPENDENCE_MODEL.md
- THREAT_MODEL.md
- ASSURANCE_CASE.md
- INTERFACE_CONTROL_DOCUMENT.md
- TEST_STRATEGY.md
- IMPLEMENTATION_PLAN.md
- IMPLEMENTATION_REPORT.md
- Agent implementation
- Automated tests
- Interactive demonstrator
- CI workflow
- Q80 issue/report publication adapter, record schemas, permission policy and publication acceptance tests

## 9. Acceptance criteria

Demonstrate that:

- Neither chick can approve its own work.
- Neither chick can modify the other's verification criteria without authorization.
- Agreement between agents does not automatically establish correctness.
- Unsupported findings can be challenged.
- False positives and false negatives are measurable.
- Human decisions override agent decisions.
- Agents cannot prevent authorized termination.
- Audit activity does not create uncontrolled recursive workflows.
- All claims are traceable to evidence.
- An authorized audit of Trouble Chick I creates a Markdown report and a confirmed issue in a disposable test repository; replay produces no duplicate.
- Unknown evidence does not automatically generate an NCR; public/private boundaries, denied writes, issue closure, partial failure, budget and stop controls are tested.
- Trouble Chick I cannot suppress Trouble Chick II's findings; neither agent can close its own NCR or approve release.

## 10. Execution instructions

First inspect the reference repositories. Document the proposed architecture, reuse opportunities and implementation plan. Then implement and test the demonstrator.

Preserve the existing Trouble Chick project. Do not modify unrelated repositories or publish private research material.

Report implementation results, test evidence, limitations and remaining risks. Do not claim successful integration without verification.

**Final principle: Audit the auditor. Nobody is exempt. Not even Trouble Chick II.**
