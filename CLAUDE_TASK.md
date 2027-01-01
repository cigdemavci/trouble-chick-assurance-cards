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

## 10. Execution instructions

First inspect the reference repositories. Document the proposed architecture, reuse opportunities and implementation plan. Then implement and test the demonstrator.

Preserve the existing Trouble Chick project. Do not modify unrelated repositories or publish private research material.

Report implementation results, test evidence, limitations and remaining risks. Do not claim successful integration without verification.

**Final principle: Audit the auditor. Nobody is exempt. Not even Trouble Chick II.**
