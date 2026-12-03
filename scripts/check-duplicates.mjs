// Publish gate for the daily insight routine: fails when a new post re-uses a source or an id.
// Run: node scripts/check-duplicates.mjs
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Pairs published before this date are already handled by build-seo's canonical mapping.
export const DEDUP_SINCE = '2026-12-04';

export function normalizeSourceUrl(url) {
  if (!URL.canParse(url)) return String(url);
  const u = new URL(url);
  // Always re-serialise, so URLs with and without utm params encode the rest identically.
  const query = new URLSearchParams([...u.searchParams].filter(([key]) => !key.startsWith('utm_'))).toString();
  return u.hostname.replace(/^www\./, '') + u.pathname.replace(/\/+$/, '') + (query ? '?' + query : '');
}

export function findNewDuplicates(posts) {
  const problems = [];
  posts.forEach((post, i) => {
    if (String(post.date) < DEDUP_SINCE) return;
    posts.forEach((other, j) => {
      if (i === j) return;
      if (post.id === other.id) problems.push(post.id + ': id already used');
      if (post.sourceUrl && other.sourceUrl &&
          normalizeSourceUrl(post.sourceUrl) === normalizeSourceUrl(other.sourceUrl)) {
        problems.push(post.id + ': sourceUrl already used by ' + other.id + ' (' + post.sourceUrl + ')');
      }
    });
  });
  return problems;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = dirname(dirname(fileURLToPath(import.meta.url)));
  const problems = findNewDuplicates(JSON.parse(readFileSync(join(root, 'data', 'insights.json'), 'utf8')));
  if (problems.length) {
    console.error('Duplicate posts:\n' + problems.join('\n'));
    process.exit(1);
  }
  console.log('No new duplicate posts.');
}
