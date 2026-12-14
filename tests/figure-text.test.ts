import { describe, expect, it } from 'vitest';
import { formatNum, templatize } from '../scripts/lib/figure-text.mjs';

describe('numbers in translated figures', () => {
  const { key, nums } = templatize('Pay a fee of €2,500 for 1,500 shares in 2026');
  const [fee, shares] = nums;

  it('lifts money and plain numbers out of the text, but not years', () => {
    expect(key).toBe('Pay a fee of {0} for {1} shares in 2026');
    expect(nums).toHaveLength(2);
  });

  it('groups 4-digit numbers in Spanish and Italian, like the lesson texts (2.500 €, 1.500)', () => {
    for (const loc of ['es', 'it']) {
      expect(formatNum(fee, loc)).toBe('2.500 €');
      expect(formatNum(shares, loc)).toBe('1.500');
    }
  });

  it('keeps the Austrian money format and dot-grouped plain numbers in German', () => {
    expect(formatNum(fee, 'de')).toBe('€ 2.500');
    expect(formatNum(shares, 'de')).toBe('1.500');
  });

  it('groups percentages of 1,000 or more with a dot in German, like the lessons (1.600 %)', () => {
    const [pct] = templatize('changed by 1,600% in two weeks').nums;
    expect(formatNum(pct, 'de')).toBe('1.600\u00a0%');
    expect(formatNum(pct, 'fr')).toBe('1\u202f600\u00a0%');
  });
});
