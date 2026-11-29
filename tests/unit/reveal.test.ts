import { expect, test } from 'vitest';
import { shouldAnimate } from '../../src/scripts/reveal';

test('only first-visit heroes and allowed motion animate', () => {
  expect(shouldAnimate({ reducedMotion: true, firstLoadDone: false, isHero: true })).toBe(false);
  expect(shouldAnimate({ reducedMotion: false, firstLoadDone: true, isHero: true })).toBe(false);
  expect(shouldAnimate({ reducedMotion: false, firstLoadDone: false, isHero: true })).toBe(true);
  expect(shouldAnimate({ reducedMotion: false, firstLoadDone: true, isHero: false })).toBe(true);
});
