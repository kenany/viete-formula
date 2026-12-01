import { vieteFormula } from 'viete-formula';
import { describe, expect, it } from 'vitest';

describe('vieteFormula', () => {
  it('should be a function', () => {
    expect(vieteFormula).toBeTypeOf('function');
  });

  it('should approach pi as the series increases', () => {
    for (let i = 2; i < 28; i++) {
      expect(vieteFormula(i)).toBeGreaterThan(vieteFormula(i - 1));
    }

    // After n = 27 JavaScript doesn't store enough decimal places. Checking
    // equality of doubles is bad but it actually works here.
    for (let i = 28; i < 1001; i++) {
      expect(vieteFormula(i)).toBe(3.141_592_653_589_794);
    }
  });
});
