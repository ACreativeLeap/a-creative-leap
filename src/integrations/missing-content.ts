import type { AstroIntegration } from 'astro';
import { missingSections } from '../lib/content';

export default function missingContent(): AstroIntegration {
  return {
    name: 'missing-content',
    hooks: {
      'astro:build:done': ({ logger }) => {
        const m = missingSections();
        if (m.length) logger.warn(`Omitted (content missing): ${m.join(', ')}`);
      },
    },
  };
}
