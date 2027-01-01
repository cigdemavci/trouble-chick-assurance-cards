# ASR – Architecture – Code – Test traceability — trouble-chick-assurance-cards

Date: 2027-01-01 · **Working traceability baseline / candidate links, not verification certification**.

- Source snapshot: [ccfe4322f97bdb7fb357234bc84126c017fd00a7](https://github.com/cigdemavci/trouble-chick-assurance-cards/tree/ccfe4322f97bdb7fb357234bc84126c017fd00a7) · [maturity assessment](ARCHITECTURE_MATURITY_ASSESSMENT_V3.md) · [candidate architecture](ARCHITECTURE_ALTERNATIVES_V2.md) · [quality comparison](ARCHITECTURE_ALTERNATIVES_QUALITY_EVALUATION_V2_1.md)
- [Requirements or research charter](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/REQUIREMENTS.md) · [quality model](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/QUALITY_MODEL.md) · [coverage policy / portfolio register](https://github.com/cigdemavci/lab-project-maturity-assessment/blob/main/13_ASR_ARCHITECTURE_CODE_TEST_TRACEABILITY_REGISTER.md)
- Current scope: AML1 aday (mevcut kapsam); selected design **B (candidate)**, component chain Card catalogue → answer evaluator → lab state → local progress → renderer. Keep previous baseline A and D where applicable separate from candidate B/C.
- Existing code candidates 8; existing test file candidates 0; new wave-1 scenarios 6; unique linked test-file paths 2.
- Source-role evidence is bounded and prior recovered-source observation; symbolic matches are tentative and file-only references explicitly unresolved.
- Source gap: app.js/deck.js/labs.js kart, artwork, lab ve progress işlevleri içeriyor; aday CardPresenter tek sınıfa indirgenmiş, gerçek UI/state/evaluation modülleri çizilmeli.

## 1. Coverage baseline and initial target

| Metric | Initial target (each project, no portfolio averaging) | Current reported state |
|---|---|---|
| Structural line coverage | ≥80% of owned executable production source, per applicable language | UNKNOWN — no instrumented baseline read or run in this round |
| Structural branch coverage | ≥80% per applicable instrumented language; justified reviewed N/A only if genuinely inapplicable | UNKNOWN — measure independently |
| ASR test-link planning coverage | ≥80% of applicable ASRs: at least 5/6 when all applicable (eventual complete trace) | 3/6 (50.0%) candidate or partial evidence links; NOT confirmed coverage |
| ASR verified response coverage | ≥80% initial progress goal; mandatory criteria must ALL be PASS for acceptance, including critical security/safety | UNKNOWN — no full accepted ASR measurement in current evidence |
| Critical mandatory ASR verification | 100%; no compensating average, no known FAIL or UNKNOWN for acceptance | UNKNOWN; review mandatory applicability and targets |

**No promotion:** 80% is an engineering progress threshold, not automatic release approval, AML4/5, or permission to omit mandatory requirements. Use ceil(0.8 × applicable ASRs); N/A only with rationale/reviewer. Current candidate count is not code coverage, tested coverage or independently confirmed test-to-ASR coverage. Status profile: PASS_SUBSCENARIO=3; GAP=3.

## 2. Complete ASR traceability matrix

| ASR / requirement | Target architecture (candidate role) | Observed code trace (candidate) | Test trace / execution evidence | Required verification / gap |
| --- | --- | --- | --- | --- |
| QA-01 — REQ-TROUBLE-CHICK-ASSURANCE-CARDS-01; Functional suitability / completeness and appropriateness; Standard | CardPresenter → ContentGuard → CardExplanation · B candidate (not approved) | [`index.html`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/index.html); [`app.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/app.js) (file-only; exact responsible symbol UNKNOWN) | [`QA-01 every mission accepts the evidence verdict and records it locally`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/tests/architecture_quality.test.cjs#L32) — BLOCKED (browser); [`QA-01 incorrect verdict does not solve a mission`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/tests/architecture_quality.test.cjs#L41) — BLOCKED (browser); [`QA-01 all 15 teaching case verdict fixtures match independent expected labels`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/tests/architecture_core.test.cjs#L10) — PASS_SUBSCENARIO (VM/core) | AT-QA-01-01: Play each mission fixture; evidence and decision feedback correspond to the selected case. → Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN.; current full ASR verification UNKNOWN. |
| QA-02 — REQ-TROUBLE-CHICK-ASSURANCE-CARDS-02; Interaction capability / operability; Standard | CardSelection → CardPresenter → CardExplanation · B candidate (not approved) | [`index.html`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/index.html); [`app.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/app.js) (file-only; exact responsible symbol UNKNOWN) | [`QA-02/03 switching language retains local progress; external network isolated`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/tests/architecture_quality.test.cjs#L47) — BLOCKED (browser); [`QA-02 bilingual fixture explanations exist for all cards`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/tests/architecture_core.test.cjs#L11) — PASS_SUBSCENARIO (VM/core) | AT-QA-02-01: Switch English/Turkish and revisit mission; no loss of intended state. → Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN.; current full ASR verification UNKNOWN. |
| QA-03 — REQ-TROUBLE-CHICK-ASSURANCE-CARDS-03; Security / integrity, confidentiality or accountability; Critical-candidate | CardSelection → ContentGuard → SessionState · B candidate (not approved) | [`index.html`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/index.html); [`app.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/app.js) (file-only; exact responsible symbol UNKNOWN) | [`QA-02/03 switching language retains local progress; external network isolated`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/tests/architecture_quality.test.cjs#L47) — BLOCKED (browser); [`QA-03 application source parses and local progress key exists`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/tests/architecture_core.test.cjs#L12) — PASS_SUBSCENARIO (VM/core) | AT-QA-03-01: Use offline browser and monitor network; game state remains local, external links explicit. → Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN.; current full ASR verification UNKNOWN. |
| QA-04 — REQ-TROUBLE-CHICK-ASSURANCE-CARDS-04; Reliability / robustness; Standard | CardSelection → ContentGuard → CardExplanation · B candidate (not approved) | [`index.html`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/index.html); [`app.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/app.js) (file-only; exact responsible symbol UNKNOWN) | No plausible named test matched in scanned scope; requires link/review or new test | AT-QA-04-01: Exercise malformed, missing and unsupported input at actual module boundary; explicit rejection/UNKNOWN and no silent false success. → Count unhandled failures and unsupported favorable outcomes: 0 in approved fixture corpus.; current full ASR verification UNKNOWN. |
| QA-05 — REQ-TROUBLE-CHICK-ASSURANCE-CARDS-05; Maintainability / analyzability and testability; Standard | CardPresenter → SessionState · B candidate (not approved) | [`index.html`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/index.html); [`app.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/app.js) (file-only; exact responsible symbol UNKNOWN) | No plausible named test matched in scanned scope; requires link/review or new test | AT-QA-05-01: Re-run the documented scenario on a clean versioned environment; record input hash/version, command, output and verdict. → 100% of evaluated scenarios have revision and result trace; reproducibility observed or agreed stochastic tolerance.; current full ASR verification UNKNOWN. |
| QA-06 — Derived quality objective; owner sets target; Performance efficiency / time and resource behavior; Standard | CardPresenter → CardExplanation → SessionState · B candidate (not approved) | [`index.html`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/index.html); [`app.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/ccfe4322f97bdb7fb357234bc84126c017fd00a7/app.js) (file-only; exact responsible symbol UNKNOWN) | No plausible named test matched in scanned scope; requires link/review or new test | AT-QA-06-01: On a representative declared workload, record latency/runtime (including distribution when appropriate), memory and input size; compare baseline to candidate. → Baseline measured first; numerical budget/degradation tolerance owner-approved before gate; current limit TBD.; current full ASR verification UNKNOWN. |

Status vocabulary: CANDIDATE_EXISTING = test name/body matched the scenario (first 250 lines sampled), no executed verdict asserted; PASS/FAIL_SUBSCENARIO = previous wave-1 observed test verdict, does not certify entire ASR; BLOCKED/NOT_RUN = authored but not run; GAP = no plausible test link from bounded scan; DESIGN_ONLY = implementation not detected. Multiple links may have mixed statuses. FAIL_SUBSCENARIO takes precedence in row summary. Candidate matches require engineering review; a missing tentative match is not proof no test exists. All full ASRs are UNKNOWN until evidence and target are approved.

## 3. ASR test completion backlog — executable test definitions to review

### AT-QA-01-01 — Functional suitability / completeness and appropriateness

- Requirement/criterion: REQ-TROUBLE-CHICK-ASSURANCE-CARDS-01 / QA-01. Stimulus: Play each mission fixture; evidence and decision feedback correspond to the selected case.
- Oracle/response measure: Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN.
- Fixture: independently defined expected result(s) for the stated scenario; retain input, seed/configuration, source + architecture revisions. Include nominal and relevant boundary/negative cases; for analysis-only or human criteria use appropriate reviewed evidence rather than an artificial unit assertion.
- Current evidence: PASS_SUBSCENARIO; file-only source pointer. Review linked tests against full oracle, extend where subscenario or static sample is insufficient.
- Exit: approved target met with raw artifact, independent review; failure or missing evidence cannot certify the full ASR.

### AT-QA-02-01 — Interaction capability / operability

- Requirement/criterion: REQ-TROUBLE-CHICK-ASSURANCE-CARDS-02 / QA-02. Stimulus: Switch English/Turkish and revisit mission; no loss of intended state.
- Oracle/response measure: Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN.
- Fixture: independently defined expected result(s) for the stated scenario; retain input, seed/configuration, source + architecture revisions. Include nominal and relevant boundary/negative cases; for analysis-only or human criteria use appropriate reviewed evidence rather than an artificial unit assertion.
- Current evidence: PASS_SUBSCENARIO; file-only source pointer. Review linked tests against full oracle, extend where subscenario or static sample is insufficient.
- Exit: approved target met with raw artifact, independent review; failure or missing evidence cannot certify the full ASR.

### AT-QA-03-01 — Security / integrity, confidentiality or accountability

- Requirement/criterion: REQ-TROUBLE-CHICK-ASSURANCE-CARDS-03 / QA-03. Stimulus: Use offline browser and monitor network; game state remains local, external links explicit.
- Oracle/response measure: Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN.
- Fixture: independently defined expected result(s) for the stated scenario; retain input, seed/configuration, source + architecture revisions. Include nominal and relevant boundary/negative cases; for analysis-only or human criteria use appropriate reviewed evidence rather than an artificial unit assertion.
- Current evidence: PASS_SUBSCENARIO; file-only source pointer. Review linked tests against full oracle, extend where subscenario or static sample is insufficient.
- Exit: approved target met with raw artifact, independent review; failure or missing evidence cannot certify the full ASR.

### AT-QA-04-01 — Reliability / robustness

- Requirement/criterion: REQ-TROUBLE-CHICK-ASSURANCE-CARDS-04 / QA-04. Stimulus: Exercise malformed, missing and unsupported input at actual module boundary; explicit rejection/UNKNOWN and no silent false success.
- Oracle/response measure: Count unhandled failures and unsupported favorable outcomes: 0 in approved fixture corpus.
- Fixture: independently defined expected result(s) for the stated scenario; retain input, seed/configuration, source + architecture revisions. Include malformed, missing and unsupported inputs with explicit reject/UNKNOWN.
- Current evidence: GAP; file-only source pointer. Write and execute this scenario (after implementation/approved applicability where needed).
- Exit: approved target met with raw artifact, independent review; failure or missing evidence cannot certify the full ASR.

### AT-QA-05-01 — Maintainability / analyzability and testability

- Requirement/criterion: REQ-TROUBLE-CHICK-ASSURANCE-CARDS-05 / QA-05. Stimulus: Re-run the documented scenario on a clean versioned environment; record input hash/version, command, output and verdict.
- Oracle/response measure: 100% of evaluated scenarios have revision and result trace; reproducibility observed or agreed stochastic tolerance.
- Fixture: independently defined expected result(s) for the stated scenario; retain input, seed/configuration, source + architecture revisions. Repeat unchanged inputs in clean environment; compare artifacts and revision trace.
- Current evidence: GAP; file-only source pointer. Write and execute this scenario (after implementation/approved applicability where needed).
- Exit: approved target met with raw artifact, independent review; failure or missing evidence cannot certify the full ASR.

### AT-QA-06-01 — Performance efficiency / time and resource behavior

- Requirement/criterion: Derived quality objective; owner sets target / QA-06. Stimulus: On a representative declared workload, record latency/runtime (including distribution when appropriate), memory and input size; compare baseline to candidate.
- Oracle/response measure: Baseline measured first; numerical budget/degradation tolerance owner-approved before gate; current limit TBD.
- Fixture: independently defined expected result(s) for the stated scenario; retain input, seed/configuration, source + architecture revisions. Measure representative workload at approved budget; no fabricated numeric threshold.
- Current evidence: GAP; file-only source pointer. Write and execute this scenario (after implementation/approved applicability where needed).
- Exit: approved target met with raw artifact, independent review; failure or missing evidence cannot certify the full ASR.

## 4. Measurement protocol

- **JavaScript/HTML:** Node: c8/Istanbul for executed application modules; Chromium E2E: instrument owned browser JS with Istanbul/source maps including inline script; Playwright V8 coverage can support line/range evidence but alone is not branch coverage. Exclude markup only, not inline application script. Capture separate unit and browser reports and merge only matching source revisions.

- Freeze source/architecture and requirements SHA; list in-scope production files/modules and explicit reviewed exclusions (test code, generated/vendor code, build output; never exclude untested owned critical code). Use instrumentation of actual production modules; static checks and extracted VM functions do not demonstrate whole-program structural coverage.
- Compute line and branch separately: covered / coverable × 100 from raw instrumentation. Multi-language projects must meet 80% in each applicable language, not average. Report totals and numerator; no tool output / zero denominator = UNKNOWN (or independently justified N/A), never 100%.
- ASR link coverage = reviewed applicable ASRs with an actual trace to an adequate test/analysis plan divided by applicable ASRs. Verified ASR coverage = fully satisfied approved applicable ASRs divided by applicable ASRs. Record PASS/FAIL/UNKNOWN/N/A and evidence paths; links alone are not verification.
- Store reproducible command, environment, fixture, revision, report, target/actual, independent reviewer and open deviations. Run negative and boundary fixtures in addition to line/branch coverage; no reduction of failing assertions to meet 80%.
- Target register and evidence gate in central project. This MD does not alter source, write missing tests, run tests or change CI; next iteration fills/executes test gaps and captures instrumented reports.
