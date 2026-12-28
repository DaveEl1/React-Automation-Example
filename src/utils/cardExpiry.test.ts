import { describe, expect, it } from 'vitest';
import { isCardExpired } from './cardExpiry';

describe('isCardExpired', () => {
  it('accepts a card until the last moment of its expiry month', () => {
    expect(isCardExpired('02/28', new Date(2028, 1, 1))).toBe(false);
    expect(isCardExpired('02/28', new Date(2028, 1, 29, 23, 59, 59))).toBe(false);
  });

  it('rejects a card from the first day of the next month', () => {
    expect(isCardExpired('02/28', new Date(2028, 2, 1))).toBe(true);
  });

  it('handles a December expiry', () => {
    expect(isCardExpired('12/28', new Date(2028, 11, 31))).toBe(false);
    expect(isCardExpired('12/28', new Date(2029, 0, 1))).toBe(true);
  });

  it('compares the year before the month', () => {
    expect(isCardExpired('01/30', new Date(2028, 11, 15))).toBe(false);
    expect(isCardExpired('12/20', new Date(2028, 0, 15))).toBe(true);
  });
});
