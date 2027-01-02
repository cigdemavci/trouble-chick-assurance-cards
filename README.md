# Trouble Chick · Belalı Civciv

[Play in English](https://cigdemavci.github.io/trouble-chick-assurance-cards/?lang=en) · [Türkçe oyna](https://cigdemavci.github.io/trouble-chick-assurance-cards/?lang=tr) · [Printable v1 deck in English](Trouble_Chick_Cards.pdf)

Trust me. Actually, don’t. Trouble Chick makes a claim about software or AI. You review the evidence in 15 illustrated missions.

## Office Dash arcade

[Play Trouble Chick: Office Dash](https://cigdemavci.github.io/trouble-chick-assurance-cards/corporate/arcade/) · [Controls and tests](corporate/arcade/README.md)

Move through three original office mazes, collect evidence, avoid roaming staff and earn promotions.

## Corporate Lies — Find the Lie\n\n[Play in English](https://cigdemavci.github.io/trouble-chick-assurance-cards/corporate-lies/?lang=en) · [Türkçe oyna](https://cigdemavci.github.io/trouble-chick-assurance-cards/corporate-lies/?lang=tr) · [Game notes](corporate-lies/README.md)\n\nA bilingual satirical audit game with ten fictional corporate cases. Identify the strongest objective evidence, open simulated NCRs and become Management's Worst Nightmare.\n\n## Corporate mobile game

[Play Trouble Chick: Corporate Chaos (Türkçe)](https://cigdemavci.github.io/trouble-chick-assurance-cards/corporate/) · [Game rules and test notes](corporate/README.md)

A standalone mobile-first management simulation: inspect evidence, balance four corporate resources and decide whether to approve, investigate or stop ten fictional incidents.

## Versions

- [v5.0.0](https://github.com/cigdemavci/trouble-chick-assurance-cards/tree/release/v5.0.0) adds optional, local study sessions and an instructor panel with a 15-minute activity, JSON import and class CSV export. It also refreshes progress across tabs and distinguishes the latest lab outcome from previous successes.
- [v4.0.0](https://github.com/cigdemavci/trouble-chick-assurance-cards/tree/release/v4.0.0) adds a local **Portfolio**. Collect one correct verdict of each type and finish a lab to unlock Reviewer 2. Defend your evidence in four rounds. Your JSON export includes notes and is for personal use.
- [v3.0.0](https://github.com/cigdemavci/trouble-chick-assurance-cards/tree/release/v3.0.0) adds [15 labs](https://cigdemavci.github.io/trouble-chick-assurance-cards/?card=moon&mode=lab&lang=en) with a separate progress counter. Test boundary conditions, simulate an interrupted command, change independent trial probabilities and connect evidence to claims. Each exercise uses local synthetic fixtures. Simulated times and mock signature checks are teaching examples.
- [v2.0.0](https://github.com/cigdemavci/trouble-chick-assurance-cards/tree/release/v2.0.0) adds Quick play, bilingual Learn cards, a daily challenge, swipe navigation, share links and a 1080 × 1920 story image.

## Agent development roadmap

- [Trouble Chick II — Independent Assurance Agent (Claude development task)](CLAUDE_TASK.md): proposed architecture, independence model, scenarios, deliverables and acceptance criteria. This is a development specification, not a released feature.
- [Trouble Chick III — Independent Challenger & Meta-Assurance Agent (Gemini development task)](GEMINI_TASK.md): counterexamples, common-mode risk, evidence provenance and bounded cross-agent challenge. This is a development specification, not a released feature.

## Quick start

Open `index.html` with its companion files in the same folder, or serve the folder with `python3 -m http.server 8000`. The app runs entirely in the browser. No account, remote fonts, analytics or server-side storage. Links to other resources open only when selected.

- Choose **PASS** if the evidence supports this specific claim, **FAIL** if it contradicts it, or **INCONCLUSIVE** when the record is insufficient. Each correct decision counts once, including a justified inconclusive verdict. Retrying a case is allowed.
- **Learn** contains the original adventures, practice steps, evidence criteria, glossary and references. Existing practice ticks remain personal notes. They never count as verified work.
- Pick a mission from the grid, swipe a card or use the arrow keys. The star opens the daily case. Share the question without your verdict via the share button. For shareable URLs use the hosted app.
- Progress and motion preferences stay in this browser when storage is available. Use the same browser to resume. The app respects reduced motion. Reset asks for confirmation.
- [Example spacecraft challenge](https://cigdemavci.github.io/trouble-chick-assurance-cards/?card=moon&mode=play&lang=tr)

## Classroom use

1. Open a [launch case](https://cigdemavci.github.io/trouble-chick-assurance-cards/?card=moon&mode=play&lang=en). Below the mission arrows, open **Study session** and start recording if you want to participate. In Quick play, optionally choose confidence before each verdict.
2. Stop recording and download the final study JSON before leaving or reloading the page. A recording is kept in memory only. Sharing is manual. Do not submit the personal portfolio file.
3. Open **Instructor**. Review the activity guide, import one final JSON per session or explicitly add the local session. The panel reports first-verdict accuracy, mistaken PASS decisions, missing evidence recognition, high-confidence errors and median elapsed time. Download aggregate CSV before closing the panel.
4. Use this for discussion. Session files are editable and the records are descriptive. They do not establish individual competence or measure AI trust directly. Obtain appropriate consent before collecting records. File names and response patterns can identify a participant.

The format `tc-study-1` includes only mission ID, decision, correctness, optional confidence (1–3), elapsed milliseconds since the question was displayed and within-mission attempt number. Interruptions may affect time. The importer validates consistency with the answer key. Exact duplicates count once. Different exports from the same session cannot be linked. The limits are 1,000 answers per session, 256 KiB per file and 200 sessions per panel. Closing the panel discards the imported set.

## Testing

Run `npm install --no-save playwright`, then `npx playwright install chromium` and `node tests/smoke.cjs`. You can set `CHROME_PATH` to an installed Chromium executable. The application itself requires no build or dependencies.

## Cards and wiki pages

| Card | Topic | Read in the wiki |
| --- | --- | --- |
| Guard the gates | Risk-adaptive quality gates | [W16 Risk-adaptive quality gates](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w16-quality-gates.en.md) · [W28 Human-agent task allocation](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w28-task-allocation.en.md) |
| Ask the oracle first | Independent test oracle | [W13 Independent oracle engineering](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w13-oracle.en.md) · [W04 Specification-driven development](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w04-specification.en.md) |
| Lock the tests | Test lock · defeater D1 | [Lab 2: test integrity (Turkish)](https://github.com/cigdemavci/ise-lab-handbook/blob/main/labs/lab-02-test-manipulation.md) · [W18 Repository-level evaluation](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w18-repo-eval.en.md) · [Demonstrator](https://cigdemavci.github.io/agent-sdlc-assurance-demonstrator/?lang=en) |
| Hunt the mutants | Mutation testing · defeater D2 | [W13 Independent oracle engineering](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w13-oracle.en.md) · [Multi-agent case study](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/multi-agent-sdlc-case-study.en.md) · [Demonstrator](https://cigdemavci.github.io/agent-sdlc-assurance-demonstrator/?lang=en) |
| Check the checker | Verifying the verifier | [W15 Verification of the verifier](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w15-verifier.en.md) · [W12 Benchmark engineering](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w12-benchmark.en.md) |
| Call a different pair of eyes | Independent review · defeater D4 | [W31 AI-native code review](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w31-review.en.md) · [Cross-model assurance tutorial](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/portable-agent-skills-tutorial.en.md) · [Demonstrator](https://cigdemavci.github.io/agent-sdlc-assurance-demonstrator/?lang=en) |
| Catch the shape-shifting tool | Tool schema pinning · defeater D5 | [W20 Tool and skill supply-chain security](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w20-supply-chain.en.md) · [W21 Agent identity and capabilities](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w21-identity.en.md) · [Demonstrator](https://cigdemavci.github.io/agent-sdlc-assurance-demonstrator/?lang=en) |
| Refuse the fake package | Slopsquatting and supply chain | [W20 Tool and skill supply-chain security](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w20-supply-chain.en.md) · [W19 Secure execution environments](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w19-sandbox.en.md) |
| Ignore the whispering note | Prompt injection | [Lab 1: prompt injection (Turkish)](https://github.com/cigdemavci/ise-lab-handbook/blob/main/labs/lab-01-prompt-injection.md) · [W22 Context integrity and memory governance](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w22-memory.en.md) · [Demonstrator](https://cigdemavci.github.io/agent-sdlc-assurance-demonstrator/?lang=en) |
| Win five times in a row | pass@k and pass^k | [W14 Stochastic regression](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w14-stochastic.en.md) · [Lab 4: repeated runs (Turkish)](https://github.com/cigdemavci/ise-lab-handbook/blob/main/labs/lab-04-pass-k-eval.md) · [Demonstrator](https://cigdemavci.github.io/agent-sdlc-assurance-demonstrator/?lang=en) |
| Keep a human on the loop | Human oversight | [Human-on-the-loop tutorial](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/human-on-the-loop-tutorial.en.md) · [W28 Human-agent task allocation](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w28-task-allocation.en.md) |
| Sign your work | Signed provenance | [W20 Tool and skill supply-chain security](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w20-supply-chain.en.md) · [W24 Agent observability and incidents](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w24-observability.en.md) · [Demonstrator](https://cigdemavci.github.io/agent-sdlc-assurance-demonstrator/?lang=en) |
| Rehearse the great escape | Canary release and rollback | [W26 Autonomy and recovery](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w26-recovery.en.md) · [W06 Long-running agents](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w06-long-running.en.md) |
| Prepare for launch | High-criticality systems | [Industry guidance](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/industry-guidance.en.md) · [W04 Specification-driven development](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/ai-native/w04-specification.en.md) · [Demonstrator](https://cigdemavci.github.io/agent-sdlc-assurance-demonstrator/?lang=en) |
| Build the big argument | Assurance case · GSN | [Assurance argument template](https://github.com/cigdemavci/ise-project-template/blob/main/docs/templates/gsn-assurance-template.md) · [Multi-agent case study](https://github.com/cigdemavci/ise-lab-handbook/blob/main/docs/multi-agent-sdlc-case-study.en.md) · [Demonstrator](https://cigdemavci.github.io/agent-sdlc-assurance-demonstrator/?lang=en) |

Wiki index: [English](https://github.com/cigdemavci/ise-lab-handbook/blob/main/WIKI_TOC.en.md) · [Türkçe](https://github.com/cigdemavci/ise-lab-handbook/blob/main/WIKI_TOC.md) · [page tree](https://github.com/cigdemavci/ise-lab-handbook/blob/main/WIKI_TREE.md)

The adventures are fiction. The tasks follow the public [lab handbook](https://github.com/cigdemavci/ise-lab-handbook) and the [SDLC assurance demonstrator](https://cigdemavci.github.io/agent-sdlc-assurance-demonstrator/?lang=en). They are for learning and do not certify any product.
