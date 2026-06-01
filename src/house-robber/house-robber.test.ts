import { describe, it, expect } from 'vitest';
import { rob } from './house-robber.js';

describe('rob', () => {
  it('[1,2,3,1] → 4', () => expect(rob([1, 2, 3, 1])).toBe(4));
  it('[2,7,9,3,1] → 12', () => expect(rob([2, 7, 9, 3, 1])).toBe(12));
  it('[0] → 0', () => expect(rob([0])).toBe(0));
  it('[5] → 5', () => expect(rob([5])).toBe(5));
  it('[2,1] → 2', () => expect(rob([2, 1])).toBe(2));
  it('[1,2] → 2', () => expect(rob([1, 2])).toBe(2));
});