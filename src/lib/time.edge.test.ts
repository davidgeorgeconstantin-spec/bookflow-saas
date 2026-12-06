import { describe, expect, it } from 'vitest';
import { zonedToUtc } from './time';

// Exploratory findings turned into regression tests (docs/qa/EXPLORATORY_NOTES.md)
describe('DST edge cases in zonedToUtc (Europe/Bucharest)', () => {
  it('TC-TIME-05: spring forward (29 Mar 2026) - times around the jump convert correctly', () => {
    expect(zonedToUtc('2026-03-29', '02:00', 'Europe/Bucharest').toISOString()).toBe('2026-03-29T00:00:00.000Z'); // +02:00
    expect(zonedToUtc('2026-03-29', '04:00', 'Europe/Bucharest').toISOString()).toBe('2026-03-29T01:00:00.000Z'); // +03:00
  });
  it('TC-TIME-06: a non-existent local time (03:30 on 29 Mar 2026) is shifted forward to 04:30 local', () => {
    expect(zonedToUtc('2026-03-29', '03:30', 'Europe/Bucharest').toISOString()).toBe('2026-03-29T01:30:00.000Z');
  });
  it('TC-TIME-07: an ambiguous local time (03:30 on 25 Oct 2026) resolves to the second occurrence (+02:00)', () => {
    expect(zonedToUtc('2026-10-25', '03:30', 'Europe/Bucharest').toISOString()).toBe('2026-10-25T01:30:00.000Z');
  });
});
