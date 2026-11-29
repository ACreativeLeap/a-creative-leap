import { site } from '../data/site';
import { people } from '../data/people';
import { proof } from '../data/proof';

export function isPresent(v: unknown): boolean {
  if (v == null || v === '') return false;
  if (Array.isArray(v)) return v.length > 0;
  if (typeof v === 'object') return Object.values(v).some(isPresent);
  return true;
}

/** Labels of optional sections whose data is still empty. */
export function missingSections(): string[] {
  const checks: [string, unknown][] = [
    ['Testimonials', proof.testimonials],
    ['Choreography reel', people.reelUrl],
    ['Choreography photos', people.gallery],
    ['Instagram', site.instagram],
  ];
  return checks.filter(([, v]) => !isPresent(v)).map(([label]) => label);
}
