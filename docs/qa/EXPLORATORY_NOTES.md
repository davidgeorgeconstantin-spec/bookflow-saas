# Exploratory testing notes - DST and time zones

**Charter:** explore how the slot engine behaves around daylight-saving changes in Europe/Bucharest.
**Method:** called `zonedToUtc` for times around the 29 Mar 2026 (spring forward) and 25 Oct 2026 (fall back) transitions and compared with the expected UTC offsets (+02:00 winter, +03:00 summer).

| Local time | Result (UTC) | Verdict |
|---|---|---|
| 29 Mar 02:00 | 00:00Z (+02:00) | Correct |
| 29 Mar 03:30 (does not exist) | 01:30Z = 04:30 local | Shifted forward 1 h - acceptable, documented in TC-TIME-06 |
| 29 Mar 04:00 | 01:00Z (+03:00) | Correct |
| 25 Oct 03:30 (occurs twice) | 01:30Z = second occurrence | Convention, documented in TC-TIME-07 |
| 25 Oct 04:00 | 02:00Z (+02:00) | Correct |

**Result:** no defect found. The three non-trivial cases are now regression tests.
**Residual risk / ideas for next session:**
- A business that opens between 03:00 and 04:00 on a DST day would show a slot at a non-existent local time (low likelihood, salons rarely open then). Could be handled by skipping non-existent times.
- Manual UI pass on mobile (screenshots exist) and keyboard navigation of the booking form.
- Performance of week calendar with many bookings (not tested).
