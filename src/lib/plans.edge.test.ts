import { describe, expect, it } from 'vitest';
import { canAcceptBooking, canAddService } from './plans';

describe('plan limit boundaries (TC-PLAN-*)', () => {
  it('TC-PLAN-01: Free allows the 3rd service but not the 4th', () => {
    expect(canAddService('free', 2)).toBe(true);
    expect(canAddService('free', 3)).toBe(false);
  });
  it('TC-PLAN-02: Free allows the 30th booking of the month but not the 31st', () => {
    expect(canAcceptBooking('free', 29)).toBe(true);
    expect(canAcceptBooking('free', 30)).toBe(false);
  });
  it('TC-PLAN-03: Pro has no practical limit', () => {
    expect(canAddService('pro', 10_000)).toBe(true);
    expect(canAcceptBooking('pro', 1_000_000)).toBe(true);
  });
  it('TC-PLAN-04: a business with 0 services can always add one', () => {
    expect(canAddService('free', 0)).toBe(true);
  });
});
