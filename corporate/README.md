# Trouble Chick: Corporate Chaos (v2.0)

[Play](https://cigdemavci.github.io/trouble-chick-assurance-cards/corporate/). Mobile-first Turkish corporate career simulation in the Trouble Chick universe. No account or network scoring.

## Gameplay
- Ten fictional assurance incidents; inspect evidence (5 energy) and approve, investigate or stop. Quality, trust, energy and budget are operational resources. Reaching zero ends the run. Correct decisions earn 100 XP with evidence, 60 without.
- Three office events affect individual relationships, resources and ethics. Office actions cannot be repeated. Player choices include collaboration, prioritisation, delegation and ethically dubious shortcuts with explicit costs.
- Three board meetings after cases 3, 6 and 10. Present evidence, balance business/technical objectives or conceal problems. Each of Nermin (HR), Fikriye (operations), ChatGPT (technology), Erik (finance) and Çiğdem (CEO) votes based on their relationship, corresponding corporate metric and ethics. Votes are deterministic. Before the meeting the current support is shown; the chosen presentation changes the outcome.
- Promotions need ≥3/5 votes, case-stage XP (150/350/650), quality ≥50, ethics ≥65 and remaining operational resources. One rank per meeting plus +10 energy and +5 budget. Career ranks: Junior Denetçi, Kıdemli Denetçi, Assurance Lead, Bağımsız Denetim Direktörü. Completing all three promotions is possible but not guaranteed.
- Character dialogue reacts to decisions; audit log records office events, cases, votes and promotions. Local progress uses a separate v2 key: v1 progress is retained but does not migrate into the new career mode. Restart clears only v2 career progress. No real certification or actual HR evaluation.

## Assurance / testing
`node corporate/test.cjs` covers full 16-step career with 1000 XP and 3 promotions, relationship/ethics trade-offs, failed board vote after concealment, state serialization, duplicate or out-of-phase actions, early crisis and malformed state. Scripts are syntax checked. Offline caching uses a new v2 cache; physical mobile device, browser visual rendering, service worker and PWA installation require verification on a functioning browser.

## Roadmap
English localization, expanded scenario pools and character artwork, mobile device qualification, native app packaging.
