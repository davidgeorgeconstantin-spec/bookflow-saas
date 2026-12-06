# BookFlow - QA Test Plan

**Scope:** booking engine (slot generation, time zones, plan limits), public booking flow, roles and tenant isolation.
**Out of scope:** real payments (Stripe test mode only), real email delivery (simulated outbox), load/performance testing.

## Risks (what breaks the product, in order)
| # | Risk | Impact | Covered by |
|---|---|---|---|
| R1 | Double booking | Two customers, one slot | `slots.test.ts`, `slots.edge.test.ts`, server test 409 (TC-API-01), E2E |
| R2 | Wrong time shown/stored (time zones, DST) | Customer arrives at the wrong time | `time.test.ts`, `time.edge.test.ts`, TC-SLOT-10/11 |
| R3 | Tenant data leak | One business sees another's bookings | server test (TC-API-03) |
| R4 | Plan limits bypass / blocking paying users | Revenue loss | `plans.test.ts`, `plans.edge.test.ts`, E2E |
| R5 | Role leak (staff sees billing/revenue) | Privilege escalation | server test (TC-API-04), E2E (TC-E2E-03) |

## Test levels
| Level | Tool | Where | Count |
|---|---|---|---|
| Unit | Vitest | `src/lib/*.test.ts` | 26 |
| API | Vitest + Supertest | `server/test/api.test.ts` | 5 |
| End-to-end | Playwright | `e2e/booking.spec.ts` | 3 |
| Manual / exploratory | checklist | `docs/qa/EXPLORATORY_NOTES.md` | see notes |

## Techniques used
Boundary-value analysis (slot at closing time, notice limit, 30th/31st booking), equivalence partitioning (open/closed day, confirmed/cancelled booking), state-based testing (booking statuses), and risk-based prioritisation.

## Entry / exit criteria
- Entry: `npm install` succeeds and the app builds.
- Exit: all unit and API tests pass in CI, E2E smoke passes, no open bug of severity High.

## How to run
```bash
npm test                      # unit
cd server && npm test         # API
npm run build && npm run test:e2e   # E2E (Playwright)
```
