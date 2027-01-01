# Architecture alternatives quality evaluation — v2.1 decision support — trouble-chick-assurance-cards

Date: 2027-01-01 · Status: **provisional design evaluation / not an approved ADR**. Current quality model at [24aa93da71f0](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/24aa93da71f09a155513f54263d53ec2f3b7f1bf/QUALITY_MODEL.md). [Candidate design v2](ARCHITECTURE_ALTERNATIVES_V2.md) · [Quality model](QUALITY_MODEL.md) · [Code-gap evidence](ARCHITECTURE_CODE_GAP.md) · [Pattern analysis](PATTERN_USAGE_AND_OPPORTUNITIES.md).

## 1. Decision and comparison

**Recommended candidate: B — Modular offline learning app.**

Rationale (decisive ASRs): QA-01 (Functional suitability / completeness and appropriateness): Local card catalog, answer evaluator and lab directly meet missions; QA-02 (Interaction capability / operability): Single local UI can share bilingual labels without generated bundle seam; QA-03 (Security / integrity, confidentiality or accountability): Offline no-account state directly suits local privacy

B offers the smallest scope consistent with the existing project requirements, retaining direct mechanisms instead of unnecessary architectural commitments. For any C-favored criterion, borrow the relevant mechanism/role or revise B before approval; criteria cannot be waived by lower cost.

| Alternative | Design suitability for current project | Main strengths | Main weaknesses / blocking uncertainties | Decision |
|---|---|---|---|---|
| A — prior baseline | Observed source structure / partial evidence; design–code gap open | 8 source candidate files, 0 test candidate files; app.js/deck.js/labs.js kart, artwork, lab ve progress işlevleri içeriyor; aday CardPresenter tek sınıfa indirgenmiş, gerçek UI/state/evaluation modülleri çizilmeli. | Missing current matched test/quality evidence; no automatic carryover of old results | Preserve / reference |
| B — Modular offline learning app | Preferred for current scope | QA-01, QA-02, QA-03, QA-04, QA-06; Card catalogue > answer evaluator > lab state > local progress > renderer | No specific comparative disadvantage identified; all criteria unverified; no measured quality result | Propose B |
| C — Versioned lesson generation pipeline | Conditional alternative | No explicit C advantage in reviewed criteria; Card schema > fixture runner > assessment verifier > static bundle > learning UI | QA-01, QA-02, QA-03, QA-04, QA-06; extra boundaries/compatibility and operational cost if deployed | Retain conditionally |


**When to reopen choice:** When many lessons require repeatable publishing; no agent server. If C uniquely satisfies a mandatory criterion on matched evidence, choose C instead of B.

## 2. Complete project quality-model comparison

Method: **B stronger / C stronger / Comparable** denotes expected design suitability for the particular criterion, not PASS or FAIL. Quality model targets below are transcribed from this project. A is the actual/pre-existing baseline, not assumed compliant; D is the distinct prior target where present. No equal weights, numeric utility score or compensating average assigned. Missing evidence = UNKNOWN. If any mandatory criterion fails, the candidate is not eligible; if unknown, decision remains provisional. 

| Criterion / quality characteristic | Scenario / evidence required | Proposed target / method | A (prior baseline) | B vs C expected fit and explanation | Verification status |
|---|---|---|---|---|---|
| QA-01 — Functional suitability / completeness and appropriateness | Play each mission fixture; evidence and decision feedback correspond to the selected case. | Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN. | Sampled code / unverified | **B stronger** — Local card catalog, answer evaluator and lab directly meet missions | A/B/C: UNKNOWN (not executed) |
| QA-02 — Interaction capability / operability | Switch English/Turkish and revisit mission; no loss of intended state. | Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN. | Sampled code / unverified | **B stronger** — Single local UI can share bilingual labels without generated bundle seam | A/B/C: UNKNOWN (not executed) |
| QA-03 — Security / integrity, confidentiality or accountability | Use offline browser and monitor network; game state remains local, external links explicit. | Every mandatory fixture meets the stated expected outcome; violations = 0; absent evidence = UNKNOWN. | Sampled code / unverified | **B stronger** — Offline no-account state directly suits local privacy | A/B/C: UNKNOWN (not executed) |
| QA-04 — Reliability / robustness | Exercise malformed, missing and unsupported input at actual module boundary; explicit rejection/UNKNOWN and no silent false success. | Count unhandled failures and unsupported favorable outcomes: 0 in approved fixture corpus. | Sampled code / unverified | **B stronger** — Fewer failure boundaries and easier explicit reject/UNKNOWN in answer evaluator; C adds independent isolation but new handoff/timeout cases. | A/B/C: UNKNOWN (not executed) |
| QA-05 — Maintainability / analyzability and testability | Re-run the documented scenario on a clean versioned environment; record input hash/version, command, output and verdict. | 100% of evaluated scenarios have revision and result trace; reproducibility observed or agreed stochastic tolerance. | Sampled code / unverified | **Comparable / no clear advantage** — Both can retain revision/run manifest; B has fewer artifacts, C separates evidence per static bundle → learning UI and needs parity. | A/B/C: UNKNOWN (not executed) |
| QA-06 — Performance efficiency / time and resource behavior | On a representative declared workload, record latency/runtime (including distribution when appropriate), memory and input size; compare baseline to candidate. | Baseline measured first; numerical budget/degradation tolerance owner-approved before gate; current limit TBD. | Sampled code / unverified | **B stronger** — Lower integration overhead expected for Modular offline learning app; C may improve workload-specific capacity if When many lessons require repeatable publishing; no agent server. | A/B/C: UNKNOWN (not executed) |

Source evidence for A: [`index.html`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/index.html), [`app.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/app.js), [`deck.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/deck.js), [`labs.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/99241c6176567daac060fd372e0eb049cc4549f7/labs.js). 

## 3. Additional architecture trade-off lens (non-compensatory)

The prior quality-driven architecture extends the project model with seven factor chains; targets remain provisional and do not replace the model above.

| Factor | B tendency | C tendency | Design preference / evidence needed |
|---|---|---|---|
| Performance | Lower local handoff overhead expected; bottleneck unknown | Extra contracts, possible independent scheduling or verification; benefit unmeasured | B unless matched evidence shows C improvement. 30 repetitions of a representative local scenario; p95 ≤300 ms for non-compute UI actions; separately record long compute and initial load; proposed device baseline required |
| Scalability | Bounded local workload | More independent boundaries only if required; no assumed capacity | C if selection trigger and resource limits measured. For 1× and 10× bounded fixture records, preserve correct counts and avoid unhandled errors; no concurrent-user SaaS claim |
| Reliability/recovery | Fewer interacting failure modes; local replay/restore | More isolation possible, more failure and recovery paths | Compare failure, integrity, replay and recovery; no measured RTO/RPO. 100% of approved offline startup cases; 0 silent data corruption after malformed input or reload |
| Maintainability | Small migration and actual module fit | Independent evolution if ownership different; extra contract versioning | B for small scope; C with ownership/evidence need. 0 forbidden dependencies from domain core into view code; 100% of modified critical scenarios rechecked |
| Security/safety | Smaller attack/data surface | Clearer role/trust separation if enforced; more interfaces | Mandatory authorization/no side effects and data minimization before trade-off. 0 unintended outbound requests or unauthorized write in approved offline/privacy scenarios |
| Observability | Local scoped manifest/evidence | Correlated per-stage evidence with more storage/review | C where explicit independence/value; both need revision trace. 100% of selected scenario IDs, settings and verdicts included in export/test evidence; no private inputs logged |
| Cost/resource | Lower integration burden | Added adapter, review or deployment effort | B unless measurable quality gain warrants cost; 0 required paid remote calls for offline scope; measure runtime and bundle size |

## 4. Selection gate and acceptance plan

1. Record owner-approved scenario and target thresholds at source revision; explicit applicability/N/A and required boundaries. For each quality row execute both feasible alternative slices with matched fixture and environment, preserve failure and evidence.
2. Test all mandatory scenarios first (including malformed, unknown, stale, denied and unavailable cases). Any failure or missing mandatory proof blocks final ADR and maturity promotion. Do not average security/safety against performance.
3. Compare latency/resource, complexity, traceability and recovery using the same scope and stage. Check rollback/replay integrity after failure; stateful operational scope requires approved recovery objectives and isolated restore evaluation. No live destructive operation.
4. If C is selected, verify its distinct boundary before remote deployment. If B cannot satisfy a C-favored mandatory criterion, incorporate the mechanism or choose C. Retain baseline A, alternative D where applicable, and change control.
5. Record accepted/rejected rationale and independent review, measured evidence references, owner approval and unresolved risks in a new ADR; until then **candidate only**.

**Limits:** Comparative judgments use current source samples and architectural descriptions, not new execution, measured results or verified conformance. Baseline quality scenarios remain unchanged; design preference is not architecture maturity.
