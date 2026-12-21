import { describe, expect, it } from 'vitest';
import { FIRM, HAS_PRIVATE_TERMS, PERSONAL } from './privacyTerms';

// Every file that's published in the public repo, read as text. src/private/ is git-ignored.
const sources = {
  ...import.meta.glob<string>(['/src/**/*.{ts,tsx,css,sql,json}', '!/src/private/**'], { query: '?raw', import: 'default', eager: true }),
  ...import.meta.glob<string>(['/README.md', '/CLAUDE.md', '/index.html', '/vite.config.ts', '/package.json', '/tsconfig*.json'], { query: '?raw', import: 'default', eager: true }),
  ...import.meta.glob<string>(['/supabase/**', '/public/**/*.{json,webmanifest,svg,txt}', '/.github/**/*.yml'], { query: '?raw', import: 'default', eager: true }),
};

describe('privacy: public files', () => {
  it('finds the files to check', () => {
    expect(Object.keys(sources).length).toBeGreaterThan(50);
    expect(Object.keys(sources)).toContain('/CLAUDE.md');
  });

  it.runIf(HAS_PRIVATE_TERMS)('never name the interview firm, the interview date or personal details', () => {
    const hits: string[] = [];
    for (const [file, text] of Object.entries(sources)) {
      text.split('\n').forEach((line, i) => {
        const m = line.match(FIRM) ?? line.match(PERSONAL);
        if (m) hits.push(`${file}:${i + 1} "${m[0]}"`);
      });
    }
    expect(hits).toEqual([]);
  });
});
