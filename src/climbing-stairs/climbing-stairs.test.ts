import { describe, it, expect } from 'vitest';
import { climbStairs } from './climbing-stairs.js';

describe('climbStairs', () => {
  it('n=1 → 1', () => expect(climbStairs(1)).toBe(1));
  it('n=2 → 2', () => expect(climbStairs(2)).toBe(2));
  it('n=3 → 3', () => expect(climbStairs(3)).toBe(3));
  it('n=5 → 8', () => expect(climbStairs(5)).toBe(8));
  it('n=10 → 89', () => expect(climbStairs(10)).toBe(89));
});