# Architecture test evidence — wave 1 — trouble-chick-assurance-cards

Date 2027-01-01 · baseline source revision [db6ee77861a026293aaf679db2e16ddbaf4dfed9](https://github.com/cigdemavci/trouble-chick-assurance-cards/tree/db6ee77861a026293aaf679db2e16ddbaf4dfed9) · [maturity assessment](ARCHITECTURE_MATURITY_ASSESSMENT_V3.md) · [quality model](QUALITY_MODEL.md).

**Result:** 3 PASS / 0 FAIL / 3 BLOCKED / 0 NOT RUN. No production code edited. Partial evidence, not AML gate promotion; test oracles provisional until owner approval. The source was staged from GitHub at the stated revision (bounded file dependency set); local execution Node v24.24.0 / Python 3.12.16 / g++ 14.2.0 when applicable. Browser never accessed external services; browser executable unavailable. Android static tests are not Android runtime results.

## Test files and scenario inventory

- [tests/architecture_quality.test.cjs](tests/architecture_quality.test.cjs): QA-01 every mission accepts the evidence verdict and records it locally; QA-01 incorrect verdict does not solve a mission; QA-02/03 switching language retains local progress; external network isolated
- [tests/architecture_core.test.cjs](tests/architecture_core.test.cjs): QA-01 all 15 teaching case verdict fixtures match independent expected labels; QA-02 bilingual fixture explanations exist for all cards; QA-03 application source parses and local progress key exists

## Traceability to quality model

| Criterion | Requirement / test stimulus | Scope |
|---|---|---|
| QA-01 — Functional suitability / completeness and appropriateness | Play each mission fixture; evidence and decision feedback correspond to the selected case. | Relevant subset tested or test authored; see named test and execution status. Full ASR gate UNKNOWN. |
| QA-02 — Interaction capability / operability | Switch English/Turkish and revisit mission; no loss of intended state. | Relevant subset tested or test authored; see named test and execution status. Full ASR gate UNKNOWN. |
| QA-03 — Security / integrity, confidentiality or accountability | Use offline browser and monitor network; game state remains local, external links explicit. | Relevant subset tested or test authored; see named test and execution status. Full ASR gate UNKNOWN. |
| QA-04 — Reliability / robustness | Exercise malformed, missing and unsupported input at actual module boundary; explicit rejection/UNKNOWN and no silent false success. | Relevant subset tested or test authored; see named test and execution status. Full ASR gate UNKNOWN. |

## Actual execution

| Command | Result | Scope |
|---|---|---|
| `node --test tests/architecture_quality.test.cjs` | BLOCKED (3 scenarios) | Chromium launcher present but actual executable missing; no browser test body executed. |
| `node --test tests/architecture_core.test.cjs` | 3 PASS / 0 FAIL | Node VM or source-level logic; not full browser |

Browser prerequisite: install Playwright (e.g. npm install --no-save playwright; npx playwright install chromium), or point CHROMIUM_PATH at a real installed browser. Run from repository root; local temporary HTTP server is loopback-only; external browser requests are blocked. Browser cases are unvalidated until executed.

15 reviewed case answers, bilingual explanations, source parse/local key pass. Actual learner interactions/progress not executed because Chromium unavailable; expected verdict fixtures are educational and not real assurance.

No failures in executed subset. Unexecuted scopes remain UNKNOWN.

## Follow-up and maturity gate

- Review acceptance targets and proposed contracts with the project owner. Open/fix confirmed defects separately; re-run unchanged acceptance tests against a new SHA.
- Run remaining UI/device, negative, integration/conformance and performance scenarios required by the quality model. Do not count partial core or static evidence as full runtime compliance.
- Preserve fixture, actual outputs, source revision, environment, independent reviewer and decision record. No AML4/5 certification or approved quality gate inferred.

