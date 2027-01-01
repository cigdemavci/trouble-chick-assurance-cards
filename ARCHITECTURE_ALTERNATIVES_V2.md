# Architecture alternatives — v2.0 (candidate) — trouble-chick-assurance-cards

**Version:** 2.0-candidate · **Date:** 2027-01-01 · **Status:** proposed / not implemented or approved. Supersession: none. Existing [architecture views](ARCHITECTURE_VIEWS.md), [code gap](ARCHITECTURE_CODE_GAP.md), [patterns](PATTERN_USAGE_AND_OPPORTUNITIES.md), [quality model](QUALITY_MODEL.md) and [quality-driven design](QUALITY_DRIVEN_ARCHITECTURE.md) retained. 
**Baseline:** [source revision `99241c617656`](https://github.com/cigdemavci/trouble-chick-assurance-cards/tree/99241c6176567daac060fd372e0eb049cc4549f7) · **Gap orientation:** Kod önde — as-built eksik.

## 1. Architecture decision drivers

- Scope and current evidence: 8 kaynak adayı; `index.html`, `app.js`, `deck.js`, `labs.js`.
- Observed mechanisms (not verified pattern conformance): DT23: app.js/deck.js/labs.js modülleri; DT38: check/answer flow eğitim simülasyonu
- Current gap: app.js/deck.js/labs.js kart, artwork, lab ve progress işlevleri içeriyor; aday CardPresenter tek sınıfa indirgenmiş, gerçek UI/state/evaluation modülleri çizilmeli.
- Pattern-driven opportunity: Card state, learning evidence, incomplete assessment; agent mimarisi zorunlu değil.
- Actor: Reviewer; core responsibility: presentCard; no unapproved scope/deployment or side effect.

## 2. Alternative B — Modular offline learning app

**Strategy:** retain and refine the smallest executable scope (or build its first vertical slice), with candidate logical decomposition.

```mermaid
flowchart LR
    N0["Card catalogue"]
    N1["answer evaluator"]
    N2["lab state"]
    N3["local progress"]
    N4["renderer"]
    N0 --> N1
    N1 --> N2
    N2 --> N3
    N3 --> N4
    N1 -. invalid or unknown .-> X["Explicit blocked or unavailable"]
    X --> R["Scoped evidence / review record"]
    N4 --> R
```

| Responsibility / component | Boundary and migration note |
|---|---|
| Card catalogue | Accept only scoped CardSelection; explicit input/schema validation. |
| answer evaluator | Pass versioned data to lab state; isolate errors and do not bypass validation. |
| lab state | Pass versioned data to local progress; isolate errors and do not bypass validation. |
| local progress | Pass versioned data to renderer; isolate errors and do not bypass validation. |
| renderer | Return CardExplanation with status, rationale and SessionState reference; no unapproved external action. |

- Pattern candidates or existing mechanisms to strengthen: [DT23 Modular Boundaries / Değişimi kapsülleme](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.5dg4mhrrdb8d); [DT38 Human Review Trigger / İnsan incelemesine yönlendirme](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.n9p8x9y7bq88); [DT25 Typed Contracts / Girdi ve çıktıyı şemayla sınırlama](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.raobtj3ckg92); [DT36 Explicit Unavailable and Unknown / Bilinmeyeni görünür tutma](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.85c10oimfl5); [DT29 Append-Only Provenance / Karar kökenini koruma](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.vh5d6b3detbt).
- Change from existing code: Mevcut modüller ve gözlemlenen işlevleri koru; Card schema/answer evaluation/local progress/state akışını ayrı modelle; test fixture.
- Expected benefit: lower change and operational cost; explicit local contracts / evidence, simpler testing. Limit: shared failure/resource boundary and possibly limited concurrency; no new SLA inferred.

## 3. Alternative C — Versioned lesson generation pipeline

**Strategy:** separate the specific responsibility or execution/verification boundary that B cannot independently satisfy, without automatically introducing microservices or real-world control.

```mermaid
flowchart LR
    N0["Card schema"]
    N1["fixture runner"]
    N2["assessment verifier"]
    N3["static bundle"]
    N4["learning UI"]
    N0 --> N1
    N1 --> N2
    N2 --> N3
    N3 --> N4
    N1 -. invalid or unknown .-> X["Explicit blocked or unavailable"]
    X --> R["Scoped evidence / review record"]
    N4 --> R
```

| Responsibility / component | Interface / separation |
|---|---|
| Card schema | Own scoped input handoff and versioned identity, reject missing authority. |
| fixture runner | Handoff to assessment verifier using typed/versioned contract; record failure or unknown with correlation. |
| assessment verifier | Handoff to static bundle using typed/versioned contract; record failure or unknown with correlation. |
| static bundle | Handoff to learning UI using typed/versioned contract; record failure or unknown with correlation. |
| learning UI | Expose only scoped output and evidence; no implied external execution. |

- Pattern candidates: [DT25 Typed Contracts / Girdi ve çıktıyı şemayla sınırlama](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.raobtj3ckg92); [DT36 Explicit Unavailable and Unknown / Bilinmeyeni görünür tutma](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.85c10oimfl5); [DT29 Append-Only Provenance / Karar kökenini koruma](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.vh5d6b3detbt); [AVCI-AP06 Replayable Evidence-Producing Experiment Pipeline](https://docs.google.com/document/d/1tMMkd9S4tIwTNS_m5NLMtMMM133CAq7rkpjd7xJPgM0/edit#heading=h.3ucbjgaka973); [DT30 Immutable Run Configuration / Koşum ayarını sabitleme](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.cqq9199uebw7); [DT23 Modular Boundaries / Değişimi kapsülleme](https://docs.google.com/document/d/1hAjnrkXDN83bqnRV-EYSn1MT95XjR_e4tEUNcM3WIrQ/edit#heading=h.5dg4mhrrdb8d).
- Change: create the C boundary alongside existing B-equivalent behavior; compare outputs and failure behavior on matched cases. As a local alternative, use separately testable modules/artifacts rather than inventing a network.
- Selection trigger: When many lessons require repeatable publishing; no agent server.
- Main trade-off: extra adapter, build/verification or duplicated artifact-management cost; measure parity and maintenance overhead.

## 4. Interface and data contracts (candidate)

CardSelection (schemaVersion, inputId, scope, sourceRevision and domain-specific payload) → CardExplanation (status, reason, sourceRevision, inputId, domain result or explicit UNKNOWN) → SessionState (runId, revision, decision/evidence references; no raw sensitive values). Existing actual DTOs take precedence; names are candidate roles.

Boundary rules:
- Validate `CardSelection` before invoking `CardPresenter` or its replacement; invalid/unknown is explicit.
- Keep domain rules and `ContentGuard` review/constraint decisions distinguishable; no bypass in B or C.
- Existing source symbols and actual field names are authoritative until a reviewed contract migration. C messages are idempotent **if** replay or retries are in scope; do not infer remote delivery from local state.
- No new external network, control plane, paid provider or sensitive source is assumed.
- Mevcut yerel çalışma kapsamını koru. Sürüm/asset/dosya ve gerekliyse local state export/restore; corrupt veya eski veri reddi ve kontrollü geri dönüş senaryosu. Ayrı backup platformu zorunlu değil.

## 5. Quality attribute scenario comparison

| Existing ASR chain | Requirement | Acceptance scenario (same project) | Verification |
|---|---|---|---|
| QA-01 functional suitability | Present illustrated missions with claim, evidence and meaningful review options | Play each mission fixture; evidence and decision feedback correspond to the selected case. | B ve C aynı fixture ile; domain çıktı eşdeğerliği; sonuçlar henüz yok. |
| QA-02 interaction capability | Provide consistent bilingual card/study experience | Switch English/Turkish and revisit mission; no loss of intended state. | B ve C aynı fixture ile; hata/unknown ve sınır davranışı; sonuçlar henüz yok. |
| QA-03 security | Run offline without accounts or unintended data transmission | Use offline browser and monitor network; game state remains local, external links explicit. | B ve C aynı fixture ile; evidence/revision ve yan etki kontrolü; sonuçlar henüz yok. |

| Quality factor | B expected design tendency | C expected design tendency | Evidence required (no measurements yet) |
|---|---|---|---|
| Performance | Lower boundary overhead; local bottleneck may remain | Extra adapter/verification overhead; isolate hot paths if useful. | 30 repetitions of a representative local scenario; p95 ≤300 ms for non-compute UI actions; separately record long compute and initial load; proposed device baseline required |
| Scalability | Limited to local approved fixture/resource bounds | May improve package/content or data maintenance, not necessarily runtime scaling. | For 1× and 10× bounded fixture records, preserve correct counts and avoid unhandled errors; no concurrent-user SaaS claim |
| Reliability | Fewer failure modes; explicit blocked/unknown | Isolation and replay possible with new failure modes; verify safe degradation and restore | 100% of approved offline startup cases; 0 silent data corruption after malformed input or reload |
| Maintainability | Minimal migration, explicit module seams | More contracts and versioning; better independent evolution if real ownership | 0 forbidden dependencies from domain core into view code; 100% of modified critical scenarios rechecked |
| Security | Smallest trust surface | Additional boundaries must not enlarge unapproved authority. | 0 unintended outbound requests or unauthorized write in approved offline/privacy scenarios |
| Observability | Local run evidence | Correlated per-stage trace increases coverage and storage burden | 100% of selected scenario IDs, settings and verdicts included in export/test evidence; no private inputs logged |
| Cost | Lower operational overhead | Extra design/test/build cost; no required hosted service. | 0 required paid remote calls for offline scope; measure runtime and bundle size |

## 6. Decision and migration

| Option | Decision |
|---|---|
| A — prior baseline | Preserve for regression reference; do not treat candidate UML as as-built implementation. |
| B — Modular offline learning app | **Recommended for first implementation/validation**, not yet selected by owner. |
| C — Versioned lesson generation pipeline | Keep as an explicit alternative with trigger; compare against B on the same fixtures and approved quality targets. |


1. Freeze source revision and approved requirements; capture input/output fixture and current test baseline if executable.
2. Build B extension/first slice in a separate change set; independently confirm component/contract links and run the 3 ASRs above plus negative cases.
3. Prototype C's unique boundary, compare B/C on same workload and authority limits; measure resource cost and recovery, reject if no material benefit.
4. Record selected architecture ADR with qualitative trade-offs and measured quality results; update UML/ICD and tests only after review.
5. Retain rollback path to prior source and confirmed artifacts; no destructive migration or automatic deployment.

**Not claimed:** this is alternative architecture derivation, not code, deployment, diagram render check, conformance certification or maturity promotion. Candidate component names are not existing class assertions. Proposed budgets referenced from quality model are provisional until baseline owner approval.
