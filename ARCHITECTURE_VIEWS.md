# Architecture views — trouble-chick-assurance-cards

**Status:** candidate logical architecture / review baseline. Not an as-built or verified conformance claim.
**Source baseline:** [`7db63240d2c6`](https://github.com/cigdemavci/trouble-chick-assurance-cards/tree/7db63240d2c630cff8ce091f6086a593f50737ab) · portfolio class **E**.
**Scope:** trouble-chick-assurance-cards; style: `static-ui`. The diagrams specify a coherent candidate design for this assessment unit, not new implementation.
**Related:** [Requirements](REQUIREMENTS.md) · [Quality model](QUALITY_MODEL.md) · [Quality-driven architecture](QUALITY_DRIVEN_ARCHITECTURE.md).
**Existing explicit architecture evidence:** none identified by portfolio screening; validate before baselining.

## 1. Architectural scope and responsibilities

| Logical element | Responsibility |
|---|---|
| BrowserView | Accept CardSelection; return outcome without bypassing the admission contract. |
| ContentGuard | Provide consistent bilingual card/study experience; reject or mark unknown if evidence is insufficient. |
| CardPresenter | Present illustrated missions with claim, evidence and meaningful review options. |
| CardExplanation | Explicit result plus rationale or blocked/unknown outcome. |
| SessionState | Run offline without accounts or unintended data transmission; logical evidence record, not a claim of deployed persistence. |

## 2. Source observations (as-is)

Only declarations found in bounded source samples are listed here. Proposed diagram names are **not** asserted to exist as code classes; no implementation relationships are inferred from filenames. Samples are not a complete static or dynamic analysis.

| Source at baseline | Observed classes | Observed named functions / callable declarations |
|---|---|---|
| [`index.html`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/7db63240d2c630cff8ce091f6086a593f50737ab/index.html) | None in sample | None in sample |
| [`app.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/7db63240d2c630cff8ce091f6086a593f50737ab/app.js) | None in sample | `escapeHTML`, `num`, `icon`, `action`, `read`, `t`, `save`, `refreshProgress`, `refreshTicks`, `warn`, `cardText`, `correct` |
| [`deck.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/7db63240d2c630cff8ce091f6086a593f50737ab/deck.js) | None in sample | `wing`, `chick`, `doc`, `T`, `pose`, `art` |
| [`labs.js`](https://github.com/cigdemavci/trouble-chick-assurance-cards/blob/7db63240d2c630cff8ce091f6086a593f50737ab/labs.js) | None in sample | `mountLab`, `pick`, `make`, `append`, `prompt`, `panel`, `btn`, `update`, `check`, `choices`, `range`, `sync` |

### Observed source structure (bounded sample)

Nodes denote actual sampled files; arrows only denote import statements that match a sampled module name, not proved runtime calls. Isolated nodes are intentional.

```mermaid
flowchart LR
    M0["index.html"]
    M1["app.js"]
    M2["deck.js"]
    M3["labs.js"]
```

## 3. Logical views (to-be, review required)

PlantUML sources are editable; embedded Mermaid equivalents are intended for GitHub preview. DFD is a distinct data-flow notation rather than UML. All interfaces below are conceptual, not externally published API contracts.

### Class view

[Editable source](architecture_views/uml/01_class.puml)

```mermaid
classDiagram
    class CardSelection {
      +String scope
      +String revision
    }
    class AssuranceCard {
      +String identity
    }
    class BrowserView {
      +submit(input)
    }
    class ContentGuard {
      +validate(input)
    }
    class CardPresenter {
      +presentCard(input)
    }
    class CardExplanation {
      +String status
      +String rationale
    }
    class SessionState {
      +String sourceRef
      +String runRef
    }
    BrowserView ..> CardSelection : accepts
    BrowserView --> ContentGuard : checks
    BrowserView --> CardPresenter : invokes after admission
    CardPresenter ..> AssuranceCard : operates on
    CardPresenter ..> CardExplanation : produces
    CardExplanation --> SessionState : references
    ContentGuard ..> SessionState : rejection evidence
```

### Component view

[Editable source](architecture_views/uml/02_component.puml)

```mermaid
flowchart LR
    U["Reviewer"] --> A
    subgraph B["Local browser process"]
      A["BrowserView"] --> G["ContentGuard"]
      G -->|admitted| E["CardPresenter"]
      E --> M["case deck schema and mission state reducer"]
      E --> X["locale adapter over stable card IDs"]
      M --> O["CardExplanation"]
      X --> O
      G -->|reject or unknown| O
      O --> T["offline assets and browser-local state boundary"]
      T --> R["SessionState"]
    end
    O --> U
```

### Activity view

[Editable source](architecture_views/uml/03_activity.puml)

```mermaid
flowchart TD
    S([Start]) --> I["Receive CardSelection"]
    I --> V["ContentGuard: Provide consistent bilingual card/study experience"]
    V --> Q{Admissible and sufficient?}
    Q -->|No or unknown| F["Reject or request missing evidence"]
    Q -->|Yes| C["presentCard: Present illustrated missions with claim, evidence and meaningful review options"]
    C --> H{"CardExplanation satisfies constraints?"}
    H -->|No or unknown| F
    H -->|Yes| R["Run offline without accounts or unintended data transmission"]
    R --> A{"Human review if action is proposed"}
    A -->|Not approved| F
    A -->|Approved or read-only| O["Return CardExplanation"]
    F --> T["Record reason in SessionState"]
    O --> T
    T --> Z([End])
```

### Data flow view (DFD, not UML)

[Editable source](architecture_views/uml/04_data_flow.puml)

```mermaid
flowchart LR
    U["External: Reviewer"] -->|CardSelection| P1(("1. Validate and normalize"))
    subgraph B["Local browser process"]
      P1 -->|Admitted CardSelection| P2(("2. presentCard"))
      P2 -->|AssuranceCard state| P3(("3. Compose result"))
      P1 -->|Invalid or missing evidence| P3
      P2 -->|Decision inputs and version| D[("SessionState (logical)")]
      P3 -->|Outcome and rationale| D
    end
    P3 -->|CardExplanation or explicit error| U
```

### Sequence view

[Editable source](architecture_views/uml/05_sequence.puml)

```mermaid
sequenceDiagram
    actor U as Reviewer
    participant A as BrowserView
    participant G as ContentGuard
    participant E as CardPresenter
    participant R as SessionState
    U->>A: submit CardSelection
    A->>G: validate scope and constraints
    alt invalid or unknown
        G-->>A: reject with reason
        A->>R: record rejected outcome
        A-->>U: explicit error or review required
    else admitted
        G-->>A: admissible input
        A->>E: presentCard(input)
        E->>E: case deck schema and mission state reducer
        E->>E: locale adapter over stable card IDs
        E-->>A: CardExplanation and rationale
        opt proposed external action
            A-->>U: request human authorization
            U-->>A: decision or no authorization
        end
        A->>R: record outcome and source refs
        A-->>U: return result or blocked status
    end
```

## 4. Quality-to-view traceability and verification

| Quality chain (quality-driven architecture) | Mechanism / pattern | Relevant view | Acceptance evidence to obtain |
|---|---|---|---|
| QA-01: functional suitability | case deck schema and mission state reducer / State | Class / component / sequence | Play each mission fixture evidence and decision feedback correspond to the selected case. |
| QA-02: interaction capability | locale adapter over stable card IDs / Adapter | Activity / DFD / sequence | Switch English/Turkish and revisit mission no loss of intended state. |
| QA-03: security | offline assets and browser-local state boundary / Module | Component / DFD / sequence | Use offline browser and monitor network game state remains local, external links explicit. |

## 5. Conformance and open decisions

- Verify each candidate responsibility against real code and existing architecture records; record class/module and interface trace links with reviewed evidence.
- Check nominal, invalid, unknown and unavailable dependency scenarios. External side effects require explicit authorization; this document does not grant it.
- Confirm interface schemas, state ownership, failure behavior, quality targets and actual measured outcomes before approval.
- Source-based implementation conformance, diagram rendering and runtime/test execution are not established by this document. No maturity-level promotion is implied.
