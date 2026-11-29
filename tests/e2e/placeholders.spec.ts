import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? htmlFiles(p) : p.endsWith('.html') ? [p] : [];
  });
}

test('placeholders never ship', () => {
  const files = htmlFiles('dist');
  expect(files.length).toBeGreaterThan(0);
  for (const f of files) expect(readFileSync(f, 'utf8'), f).not.toContain('Placeholder:');
});
