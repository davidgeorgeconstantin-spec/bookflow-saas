# BookFlow - Test cases (booking engine)

Automated cases are linked to a test by their ID (the ID is in the test name).

| ID | Area | Scenario | Expected | Automated |
|---|---|---|---|---|
| TC-SLOT-01 | Slots | Open 09-12, 60 min service | Slots every 15 min, last at 11:00 | `slots.test.ts` |
| TC-SLOT-02 | Slots | Closed day | No slots | `slots.test.ts` |
| TC-SLOT-03 | Slots | Confirmed booking in the middle | Overlapping slots removed; cancelled and other-tenant bookings ignored | `slots.test.ts` |
| TC-SLOT-04 | Slots | Minimum notice 60 min | First slot respects the notice | `slots.test.ts` |
| TC-SLOT-05 | Slots | Service ends exactly at closing | Last slot allowed | `slots.edge.test.ts` |
| TC-SLOT-06 | Slots | Service longer than the open window | No slots | `slots.edge.test.ts` |
| TC-SLOT-07 | Slots | Booking adjacent to a free slot | Adjacent slots stay free, overlapping ones blocked | `slots.edge.test.ts` |
| TC-SLOT-08 | Slots | Slot starts exactly at notice limit | Allowed | `slots.edge.test.ts` |
| TC-SLOT-09 | Slots | minNotice = 0 | Current time slot allowed | `slots.edge.test.ts` |
| TC-SLOT-10 | Slots | Business in New York | Labels in business time zone, correct UTC | `slots.edge.test.ts` |
| TC-SLOT-11 | Slots | DST change day | Correct UTC instants | `slots.edge.test.ts` |
| TC-SLOT-12 | Slots | Cancelled booking | Slot is free again | `slots.edge.test.ts` |
| TC-TIME-05 | Time | Spring-forward jump | Correct offsets before/after | `time.edge.test.ts` |
| TC-TIME-06 | Time | Non-existent local time | Shifted forward 1 h (documented behaviour) | `time.edge.test.ts` |
| TC-TIME-07 | Time | Ambiguous local time | Second occurrence (documented behaviour) | `time.edge.test.ts` |
| TC-PLAN-01 | Plans | Free: 3rd vs 4th service | 3rd allowed, 4th blocked | `plans.edge.test.ts` |
| TC-PLAN-02 | Plans | Free: 30th vs 31st booking | 30th allowed, 31st blocked | `plans.edge.test.ts` |
| TC-PLAN-03 | Plans | Pro limits | Unlimited | `plans.edge.test.ts` |
| TC-PLAN-04 | Plans | Zero services | Can add | `plans.edge.test.ts` |
| TC-E2E-01 | Booking | A client books an appointment | The owner sees the booking | `e2e/booking.spec.ts` |
| TC-E2E-02 | Plans | Free plan limits services to 3 | Fourth service blocked | `e2e/booking.spec.ts` |
| TC-E2E-03 | Roles | Staff opens billing | Access blocked | `e2e/booking.spec.ts` |
| TC-API-01 | API | Get slots, book one, book it again | Second attempt returns 409 | `server/test/api.test.ts` |
| TC-API-02 | API | Invalid booking input | 400 from Zod validation | `server/test/api.test.ts` |
| TC-API-03 | API | No session / tenant separation | 401 without session; tenants cannot see each other's data | `server/test/api.test.ts` |
| TC-API-04 | API | Staff adds a service / Free plan limit | Role check blocks staff; plan limit returns 402 | `server/test/api.test.ts` |
| TC-API-05 | API | Stripe webhook | Bad signature rejected; valid event upgrades the plan | `server/test/api.test.ts` |
