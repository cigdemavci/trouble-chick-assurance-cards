# Trouble Chick: Corporate Chaos (v0.1)

Mobile-first, standalone Turkish strategy game in the Trouble Chick universe. Launch: https://cigdemavci.github.io/trouble-chick-assurance-cards/corporate/

## Rules
Ten fictional corporate incidents. Inspect evidence (5 energy), approve, investigate or stop. A correct decision adds 100 XP with evidence or 60 without. Wrong decisions can damage quality, trust, energy and budget. You recover 6 energy each turn before action cost. Any resource reaching zero ends the run; otherwise complete ten cases. Gold requires at least 880 XP. Progress is stored locally; there is no account, network scoring or real assurance certification.

## Quality / testing
Run `node corporate/test.cjs` from repository root. Covered: 10-case winning route (1,000 XP), crisis route, single inspection cost, game-over lock, invalid state and invalid decision. Engine and UI scripts pass Node syntax checks. A mobile browser smoke test was attempted but the environment's Chromium executable is missing; visual, service-worker and physical mobile installation checks remain open. PWA manifest and offline caching are implemented but not validated on iOS/Android.

## Roadmap
- English language / accessibility and physical mobile device validation
- Office characters, departments, procedural events and unlocking levels
- Native Android/iOS packaging after gameplay validation
