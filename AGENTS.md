# AGENTS.md

- The Sin3ros prototype is frontend-only: demo data lives in src/lib/demo/data.ts and session state in a localStorage store (src/lib/demo/store.ts). Why: the user explicitly ruled out backend, Cloud, auth and external integrations for this phase.
- Buying-option logic lives in the pure module src/lib/demo/optimizer.ts with tests in src/test (bunx vitest run). Why: it is the business rule that must stay verifiable.
- Request status transitions only move forward (contacto/enviada → confirmado → vendido). Why: repeated clicks must never double-count a sale.
