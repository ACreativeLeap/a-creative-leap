import { describe, it, expect } from 'vitest';
import { isPresent, missingSections } from '../../src/lib/content';
import { home } from '../../src/data/home';
import { consulting } from '../../src/data/consulting';

describe('isPresent', () => {
  it('is false for empty values', () => {
    for (const v of ['', null, undefined, [], { a: '' }, { a: [] }]) expect(isPresent(v)).toBe(false);
  });
  it('is true for real values', () => {
    for (const v of ['x', [1], { a: 'x' }]) expect(isPresent(v)).toBe(true);
  });
});

describe('data', () => {
  it('lists missing optional sections', () => {
    expect(missingSections()).toEqual(['Testimonials', 'Choreography reel', 'Choreography photos', 'Instagram']);
  });
  it('has the five beliefs', () => {
    expect(home.beliefs.map((b) => b.name)).toEqual(['Trauma Informed', 'Collaborative', 'Inclusive', 'Strengths Based', 'Fun']);
  });
  it('has the hero headline', () => {
    expect(home.hero.headline).toBe('What if we embraced our creativity?');
    expect(home.hero.headlineAccent).toBe('to create healthier, happier people and places!');
  });
  it('has three trainings and four projects', () => {
    expect(consulting.trainings.map((t) => t.name)).toEqual(['Rooted & Reaching', 'Beyond the Behavior', 'Trauma-Informed Basics']);
    expect(consulting.projects.map((p) => p.org)).toHaveLength(4);
  });
});
