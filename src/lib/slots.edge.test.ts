import { describe, expect, it } from 'vitest';
import type { Booking, Business, Service } from '@/types';
import { availableSlots } from './slots';

// Boundary / edge-case tests that complement slots.test.ts (see docs/qa/TEST_CASES.md, TC-SLOT-*)
const mk = (hours: Business['hours'], timezone = 'Europe/Bucharest'): Business => ({
  id: 'b1', slug: 'b', name: 'Test', type: 'Salon', timezone, plan: 'free', color: '#000', createdAt: '', hours,
});
const day = (open: string, close: string): Business['hours'] => ({ 0: null, 1: { open, close }, 2: { open, close }, 3: { open, close }, 4: { open, close }, 5: { open, close }, 6: null });
const svc = (durationMin: number): Service => ({ id: 's1', businessId: 'b1', name: 'S', durationMin, price: 1, color: '#000' });
const past = new Date('2026-01-01T00:00:00Z');
const booking = (start: string, end: string): Booking => ({
  id: start, businessId: 'b1', serviceId: 's1', start, end, status: 'confirmed', createdAt: '', customer: { name: 'A', email: 'a@a.ro', phone: '' },
});

describe('availableSlots edge cases', () => {
  it('TC-SLOT-05: the last slot may end exactly at closing time', () => {
    const labels = availableSlots({ business: mk(day('09:00', '10:00')), service: svc(60), dateKey: '2026-11-23', bookings: [], now: past }).map((s) => s.label);
    expect(labels).toEqual(['09:00']);
  });

  it('TC-SLOT-06: a service longer than the opening window yields no slots', () => {
    expect(availableSlots({ business: mk(day('09:00', '10:00')), service: svc(90), dateKey: '2026-11-23', bookings: [], now: past })).toEqual([]);
  });

  it('TC-SLOT-07: back-to-back bookings do not block the adjacent slot', () => {
    // 10:00-11:00 local is booked; 09:00 (ends 10:00) and 11:00 (starts 11:00) must stay free
    const bookings = [booking('2026-11-23T08:00:00.000Z', '2026-11-23T09:00:00.000Z')];
    const labels = availableSlots({ business: mk(day('09:00', '12:00')), service: svc(60), dateKey: '2026-11-23', bookings, now: past }).map((s) => s.label);
    expect(labels).toContain('09:00');
    expect(labels).toContain('11:00');
    expect(labels).not.toContain('09:15');
    expect(labels).not.toContain('10:45');
  });

  it('TC-SLOT-08: a slot starting exactly at the minimum-notice limit is allowed', () => {
    const now = new Date('2026-11-23T06:00:00Z'); // 08:00 local + 60 min notice -> 09:00 is the earliest allowed
    const labels = availableSlots({ business: mk(day('09:00', '12:00')), service: svc(60), dateKey: '2026-11-23', bookings: [], now }).map((s) => s.label);
    expect(labels[0]).toBe('09:00');
  });

  it('TC-SLOT-09: minNoticeMin = 0 allows booking right now', () => {
    const now = new Date('2026-11-23T07:00:00Z'); // 09:00 local
    const labels = availableSlots({ business: mk(day('09:00', '12:00')), service: svc(60), dateKey: '2026-11-23', bookings: [], now, minNoticeMin: 0 }).map((s) => s.label);
    expect(labels[0]).toBe('09:00');
  });

  it('TC-SLOT-10: slot labels follow the business time zone, not the server zone', () => {
    const ny = availableSlots({ business: mk(day('09:00', '10:00'), 'America/New_York'), service: svc(60), dateKey: '2026-11-23', bookings: [], now: past });
    expect(ny[0]!.label).toBe('09:00');
    expect(ny[0]!.start).toBe('2026-11-23T14:00:00.000Z');
  });

  it('TC-SLOT-11: DST change day (EU, 25 Oct 2026) keeps correct UTC instants for normal opening hours', () => {
    const slots = availableSlots({ business: mk({ 0: { open: '09:00', close: '10:00' }, 1: null, 2: null, 3: null, 4: null, 5: null, 6: null }), service: svc(60), dateKey: '2026-10-25', bookings: [], now: past });
    expect(slots[0]!.start).toBe('2026-10-25T07:00:00.000Z'); // +02:00 after the clocks go back
  });

  it('TC-SLOT-12: a cancelled booking does not block its slot', () => {
    const cancelled = { ...booking('2026-11-23T07:00:00.000Z', '2026-11-23T08:00:00.000Z'), status: 'cancelled' as const };
    const labels = availableSlots({ business: mk(day('09:00', '12:00')), service: svc(60), dateKey: '2026-11-23', bookings: [cancelled], now: past }).map((s) => s.label);
    expect(labels).toContain('09:00');
  });
});
