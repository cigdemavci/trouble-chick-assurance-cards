# Trouble Chick: Office Dash

[Play on mobile](https://cigdemavci.github.io/trouble-chick-assurance-cards/corporate/arcade/). An original action maze game: explore fictional office floors, collect audit evidence, avoid unwanted meetings, unlock the exit and earn promotions. The previous card-based corporate career mode remains at `../`.

Three distinct interconnected office floorplans, 21 evidence files, five recurring characters, three reputation lives, 100 XP per document and 250 XP per floor; a promotion restores one reputation life (up to three). An independent-audit ability temporarily pauses staff and protects against encounters for 10 simulation ticks (1.6 s), with a 28-tick cooldown. Player movement at 160 ms per step; staff uses original pathfinding and patrol rules. Swipe, touch controls, arrow keys or WASD; space activates audit, Escape pauses. Local high score; no account. The character icon is reused from the existing Trouble Chick project.

Tests: `node corporate/arcade/test.cjs`. Covers all walkable map cells and reachable goals, movement, freeze/cooldown, pause, collisions, invulnerability, losing, evidence collection and stage completion (isolated navigation without staff), score, locked exit and a full deterministic winning playthrough with live staff. Full browser visual, physical mobile controls, offline installation, balance and live hosting require validation. The PWA manifest and cache are implemented.


## Cat scouting (v2)
Six helpers: Erik (duplicate expenditure), Fındık (missing approval), Batman (access anomaly), Ponpon (missing test evidence), Viva (workload imbalance), Kraliçe (conflict of interest). Approach within one grid space to reveal an optional hidden issue. Teal routes indicate the closest revealed issue; teal markers mark all outstanding issues. Reach a marker to collect evidence (+150 XP per unique issue). Completing the floor without optional issues remains possible; discoveries persist in a run's cat audit log after promotions. The maximum campaign score is now 3750 XP. Previous local high scores are retained. Erik is now a helpful cat instead of opposing staff; Finans Botu takes the previous patrol position.

Extra tests: all six cat coordinates and issue routes, hidden evidence cannot be scored before discovery, unique collection, findings retained across levels, and full 3750 XP route with staff isolated. Existing active-enemy winning route still passes.

## Görev 1
**Toplantılara yakalanmadan denetim belgelerini topla:** Operasyon katındaki 6 sarı denetim belgesini topla ve çıkışa ulaş. Fikriye ve Finans Botu ile karşılaşma itibar hakkı tüketir. Kedilerden alınan isteğe bağlı bulgular bonus XP sağlar.

## v2.6
Erik patrols connected corridors independently and never consumes a life on contact. Proximity reveals his budget clue; the evidence location remains fixed. Finans AI Agentı uses a robot emoji and retains the former bot's movement and meeting hazard. Other cats stay at their assigned locations.

## v2.8 — AI evidence race
A designated AI agent on every floor searches for the nearest unclaimed ordinary evidence using maze pathfinding. Civciv and AI compete for first discovery; player discoveries take priority on the same tick. A first player discovery grants 100 XP; AI-first files turn purple, remain collectible and grant 40 XP for independent verification. All ordinary evidence still required for the exit; cats' hidden findings are outside the race. More first discoveries wins an optional floor challenge, a tie is a draw. Race results persist until campaign end. Independent audit pauses AI movement/discovery. Game over and career progression still depend on survival and completing evidence, not race outcome. Maximum score remains 3750 XP.

## v2.9 — Fındık distraction
On floor 1 Fındık autonomously approaches Fikriye and occasionally roams between waypoints. When adjacent, the cat distracts Fikriye for 18 ticks (2.88 seconds), preventing movement and reputation damage on contact. The distraction has a 48-tick cooldown; Fındık remains useful after his hidden issue is collected. The AI competitor continues to search for documents. A countdown and speech icon indicate the distraction. Tests cover autonomous interception, safe status and cooldown; the previous game and AI challenge tests still run.

## v3.1 — English / Turkish
[English play](https://cigdemavci.github.io/trouble-chick-assurance-cards/corporate/arcade/play.html?lang=en&v=3.1) · [Türkçe oyna](https://cigdemavci.github.io/trouble-chick-assurance-cards/corporate/arcade/play.html?v=3.1). Language links change locale and start a fresh run, using the same engine and local high score. English localization includes interface, mission briefings, NPC and cat issues/dialogue, AI race, game feedback and instructions. Names remain unchanged. `i18n.js` is shared; no gameplay rules change. Static text and engine localization checks included in test.cjs.
