import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE_URL, MAIN_PAGES, ORG, INDEXNOW_KEY, WEBSITE } from './seo-config.mjs';

test('SITE_URL is the canonical apex without trailing slash', () => {
  assert.equal(SITE_URL, 'https://wemeet.co.kr');
});

test('MAIN_PAGES lists the 5 indexable main pages with absolute paths', () => {
  const paths = MAIN_PAGES.map((p) => p.path);
  assert.deepEqual(paths, ['/', '/about.html', '/portfolio.html', '/consulting.html', '/insights.html']);
});

test('ORG facts are grounded and include core services', () => {
  assert.equal(ORG.name, 'Wemeet');
  assert.equal(ORG.legalName, '(주)위밋');
  assert.equal(ORG.founder, 'Kenny Kim');
  assert.ok(ORG.knowsAbout.includes('웹사이트 구축'));
  assert.ok(ORG.knowsAbout.includes('AI 웹구축'));
});

test('INDEXNOW_KEY is a valid IndexNow key (hex, 8-128 chars)', () => {
  assert.match(INDEXNOW_KEY, /^[a-zA-Z0-9-]{8,128}$/);
  assert.equal(INDEXNOW_KEY, '593979ec810549dce5886aadf4a0af73');
});

test('WEBSITE.url is the apex with a single trailing slash', () => {
  assert.equal(WEBSITE.url, 'https://wemeet.co.kr/');
});

import { esc, abs, jsonLd, articleJsonLd } from './build-seo.mjs';

test('esc escapes HTML-significant characters', () => {
  assert.equal(esc('<a>&"'), '&lt;a&gt;&amp;&quot;');
});

test('abs builds absolute URLs from root-relative paths', () => {
  assert.equal(abs('/about.html'), 'https://wemeet.co.kr/about.html');
  assert.equal(abs('https://x.com/y'), 'https://x.com/y');
});

test('jsonLd wraps an object and neutralizes </script> breakout', () => {
  const out = jsonLd({ '@type': 'Thing', name: 'a</script>b' });
  assert.match(out, /<script type="application\/ld\+json">/);
  assert.doesNotMatch(out, /<\/script>b/);
  assert.match(out, /\\u003c\/script>b/);
});

test('articleJsonLd is an Article authored by the Wemeet organization', () => {
  const post = { id: 'p1', title: '제목<', summary: '요약', date: '2026-06-18', tags: ['CSS'], sourceUrl: 'https://s.com' };
  const out = articleJsonLd(post, 'https://wemeet.co.kr/insight/p1/');
  assert.match(out, /"@type": "Article"/);
  assert.match(out, /"headline": "제목\\u003c"/);
  assert.match(out, /"author": \{[\s\S]*?"@type": "Organization"[\s\S]*?"name": "Wemeet"/);
  assert.match(out, /"mainEntityOfPage": "https:\/\/wemeet\.co\.kr\/insight\/p1\/"/);
});

import { articleInnerHtml, renderInsightPage } from './build-seo.mjs';

const SAMPLE = {
  id: '2026-06-18-x', category: 'design', date: '2026-06-18',
  title: '센터링', summary: '요약문', bodyHtml: '<p>본문</p>',
  source: 'CSS-Tricks', sourceUrl: 'https://css-tricks.com/x/', tags: ['CSS', 'Layout'],
};

const FAKE_TEMPLATE = [
  '<!doctype html><html lang="ko"><head>',
  '<meta charset="UTF-8" />',
  '<meta property="og:image" content="/image/og.png" />',
  '<link rel="canonical" href="https://wemeet.co.kr/insights.html" />',
  '<title>Insights — Wemeet</title>',
  '<meta property="og:title" content="Insights — Wemeet" />',
  '<meta',
  '  property="og:description"',
  '  content="디자인·AI 및 IT 트렌드를 큐레이션합니다."',
  '/>',
  '<link rel="stylesheet" href="css/insights.css" />',
  '</head><body>',
  '<article class="insight-article" id="insightArticle" aria-live="polite"><!-- x --></article>',
  '<script src="js/insights.js"></script>',
  '</body></html>',
].join('\n');

test('articleInnerHtml mirrors renderDetail structure with server-rendered body', () => {
  const html = articleInnerHtml(SAMPLE);
  assert.match(html, /<h1 class="insight-title">센터링<\/h1>/);
  assert.match(html, /<div class="insight-body"><p>본문<\/p><\/div>/);
  assert.match(html, /Wemeet이 한국어로/);
  assert.match(html, /#CSS/);
});

test('renderInsightPage injects base, single canonical, title, article and prerender flag', () => {
  const out = renderInsightPage(SAMPLE, FAKE_TEMPLATE);
  assert.match(out, /<base href="\/" \/>/);
  assert.match(out, /<title>센터링 — Wemeet Insights<\/title>/);
  assert.equal((out.match(/rel="canonical"/g) || []).length, 1);
  assert.match(out, /rel="canonical" href="https:\/\/wemeet\.co\.kr\/insight\/2026-06-18-x\/"/);
  assert.match(out, /property="og:type" content="article"/);
  assert.match(out, /property="og:description" content="요약문"/);
  assert.doesNotMatch(out, /큐레이션합니다/);
  assert.equal((out.match(/property="og:description"/g) || []).length, 1);
  assert.equal((out.match(/property="og:image"/g) || []).length, 1);
  assert.match(out, /window\.__INSIGHT_PRERENDERED__\s*=\s*true/);
  assert.match(out, /<h1 class="insight-title">센터링<\/h1>/);
  assert.doesNotMatch(out, /<!-- x -->/);
  assert.match(out, /"@type": "Article"/);
});

test('renderInsightPage throws if the article placeholder is missing', () => {
  assert.throws(
    () => renderInsightPage(SAMPLE, '<html><head></head><body></body></html>'),
    /insightArticle not found/
  );
});

import { renderSitemap, renderRobots, renderLlms } from './build-seo.mjs';

test('renderSitemap includes all main pages and one entry per post', () => {
  const posts = [{ id: 'a', date: '2026-06-18' }, { id: 'b', date: '2026-06-17' }];
  const xml = renderSitemap(posts);
  assert.match(xml, /^<\?xml/);
  assert.match(xml, /<loc>https:\/\/wemeet\.co\.kr\/<\/loc>/);
  assert.match(xml, /<loc>https:\/\/wemeet\.co\.kr\/about\.html<\/loc>/);
  assert.match(xml, /<loc>https:\/\/wemeet\.co\.kr\/insight\/a\/<\/loc>/);
  assert.match(xml, /<lastmod>2026-06-17<\/lastmod>/);
  assert.equal((xml.match(/<loc>/g) || []).length, 5 + 2);
  assert.doesNotMatch(xml, /insight\.html/);
});

test('renderRobots allows AI crawlers and points to sitemap', () => {
  const txt = renderRobots();
  assert.match(txt, /User-agent: \*/);
  for (const bot of ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'CCBot', 'Google-Extended']) {
    assert.match(txt, new RegExp('User-agent: ' + bot));
  }
  assert.match(txt, /Sitemap: https:\/\/wemeet\.co\.kr\/sitemap\.xml/);
});

test('renderLlms leads with Wemeet summary and lists recent posts', () => {
  const posts = Array.from({ length: 25 }, (_, i) => ({
    id: 'p' + i, title: 'T' + i, summary: 'S' + i, date: '2026-06-' + String((i % 28) + 1).padStart(2, '0'),
  }));
  const txt = renderLlms(posts);
  assert.match(txt, /# Wemeet/);
  assert.match(txt, /웹사이트 구축/);
  assert.match(txt, /https:\/\/wemeet\.co\.kr\/consulting\.html/);
  assert.equal((txt.match(/\/insight\/p\d+\//g) || []).length, 20);
});

import { readFileSync } from 'node:fs';
import { indexPosts, relatedPosts, renderArchivePages, injectInsightsList, ARCHIVE_PAGE_SIZE } from './build-seo.mjs';

const mk = (n, extra = {}) => ({
  id: 'p' + String(n).padStart(3, '0'), category: n % 2 ? 'ai' : 'design',
  date: '2026-0' + (1 + (n % 8)) + '-10', title: 'T' + n, summary: 'S' + n,
  sourceUrl: 'https://s.com/' + n, tags: ['t' + (n % 3)], ...extra,
});

test('indexPosts drops repeated ids and maps a re-used sourceUrl to the earliest post', () => {
  const posts = [
    mk(1, { id: 'new', date: '2026-09-30', sourceUrl: 'https://s.com/x' }),
    mk(2, { id: 'old', date: '2026-09-20', sourceUrl: 'https://s.com/x' }),
    mk(3, { id: 'twice' }), mk(3, { id: 'twice' }),
  ];
  const { all, listed, canonicalId } = indexPosts(posts);
  assert.equal(all.length, 3);
  assert.deepEqual(listed.map((p) => p.id).sort(), ['old', 'twice']);
  assert.equal(canonicalId.get('new'), 'old');
  assert.equal(canonicalId.get('old'), 'old');
});

test('indexPosts never merges posts that have no sourceUrl', () => {
  assert.equal(indexPosts([{ id: 'a', date: '2026-01-01' }, { id: 'b', date: '2026-01-02' }]).listed.length, 2);
});

test('sitemap lists each canonical article exactly once', () => {
  const posts = [
    mk(1, { id: 'new', date: '2026-09-30', sourceUrl: 'https://s.com/x' }),
    mk(2, { id: 'old', date: '2026-09-20', sourceUrl: 'https://s.com/x' }),
    mk(3, { id: 'twice' }), mk(3, { id: 'twice' }),
  ];
  const xml = renderSitemap(posts);
  assert.equal((xml.match(/\/insight\/twice\//g) || []).length, 1);
  assert.doesNotMatch(xml, /\/insight\/new\//);
});

test('a re-used-source article points its canonical at the original', () => {
  const out = renderInsightPage(SAMPLE, FAKE_TEMPLATE, { canonicalId: 'orig' });
  assert.match(out, /rel="canonical" href="https:\/\/wemeet\.co\.kr\/insight\/orig\/"/);
  assert.equal((out.match(/rel="canonical"/g) || []).length, 1);
});

test('article pages carry crawlable related-article links outside the article body', () => {
  const posts = Array.from({ length: 12 }, (_, i) => mk(i + 1));
  const { listed } = indexPosts(posts);
  const related = relatedPosts(listed[5], listed);
  const ids = related.map((p) => p.id);
  assert.ok(ids.includes(listed[4].id) && ids.includes(listed[6].id), 'newer and older neighbours');
  assert.ok(!ids.includes(listed[5].id));
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.length <= 6);
  const out = renderInsightPage(listed[5], FAKE_TEMPLATE, { related });
  assert.match(out, /<\/article>\s*<nav class="insight-related"/);
  assert.match(out, new RegExp('href="/insight/' + ids[0] + '/"'));
  assert.match(out, /href="\/insight\/"/);
});

test('prerendered article pages do not download the 1MB data script', () => {
  const tpl = FAKE_TEMPLATE.replace('<script src="js/insights.js">', '<script src="js/insights-data.js"></script><script src="js/insights.js">');
  assert.doesNotMatch(renderInsightPage(SAMPLE, tpl), /js\/insights(-data)?\.js/);
});

test('archive pages link every listed article and have self canonicals', () => {
  const posts = Array.from({ length: ARCHIVE_PAGE_SIZE * 2 + 3 }, (_, i) => mk(i + 1));
  const { listed } = indexPosts(posts);
  const pages = renderArchivePages(listed, FAKE_TEMPLATE);
  assert.deepEqual(pages.map((p) => p.path), ['/insight/', '/insight/page/2/', '/insight/page/3/']);
  const joined = pages.map((p) => p.html).join('');
  for (const p of listed) assert.ok(joined.includes('href="/insight/' + p.id + '/"'), p.id);
  for (const pg of pages) {
    assert.ok(pg.html.includes('rel="canonical" href="https://wemeet.co.kr' + pg.path + '"'));
    assert.equal((pg.html.match(/rel="canonical"/g) || []).length, 1);
    for (const other of pages) if (other !== pg) assert.ok(pg.html.includes('href="' + other.path + '"'));
    assert.doesNotMatch(pg.html, /js\/insights(-data)?\.js/);
  }
  assert.match(pages[1].html, /<title>[^<]*2페이지[^<]*<\/title>/);
});

test('injectInsightsList server-renders latest cards and an archive link into the list page', () => {
  const { listed } = indexPosts(Array.from({ length: 30 }, (_, i) => mk(i + 1)));
  const out = injectInsightsList('<section><ul id="insightsGrid"></ul></section>', listed);
  assert.equal((out.match(/<li class="insight-card/g) || []).length, 20);
  assert.match(out, new RegExp('<ul id="insightsGrid">.*href="/insight/' + listed[0].id + '/"'));
  assert.match(out, /<\/ul>\s*<p class="insights-archive-link"><a href="\/insight\/"/);
  assert.throws(() => injectInsightsList('<div></div>', listed), /insightsGrid/);
});

const nginx = readFileSync(new URL('../nginx.conf', import.meta.url), 'utf8');

test('nginx never emits absolute redirects (they leaked http://…:8080)', () => {
  assert.match(nginx, /absolute_redirect\s+off;/);
});

test('nginx consolidates www, legacy ?id= and /index.html with 301s', () => {
  assert.match(nginx, /www\.wemeet\.co\.kr[\s\S]*?return 301 https:\/\/wemeet\.co\.kr\$request_uri;/);
  assert.match(nginx, /return 301 \/insight\/\$arg_id\/;/);
  assert.match(nginx, /\$request_uri ~ "\^\/index/);
});

test('site header links the home page as / rather than /index.html', () => {
  const header = readFileSync(new URL('../inc/header.html', import.meta.url), 'utf8');
  assert.doesNotMatch(header, /href="index\.html"/);
});

import { renderInsightsData } from './build-seo.mjs';

test('client list data is rebuilt from the JSON canonical set (no stale or duplicate cards)', () => {
  const { listed } = indexPosts([
    mk(1, { id: 'new', date: '2026-09-30', sourceUrl: 'https://s.com/x' }),
    mk(2, { id: 'old', date: '2026-09-20', sourceUrl: 'https://s.com/x' }),
    mk(3, { id: 'twice' }), mk(3, { id: 'twice' }),
  ]);
  const window = {};
  new Function('window', renderInsightsData(listed))(window);
  assert.deepEqual(window.INSIGHTS.map((p) => p.id).sort(), ['old', 'twice']);
});

test('indexPosts treats www / trailing-slash variants of a source as the same article', () => {
  const { canonicalId } = indexPosts([
    mk(1, { id: 'first', date: '2026-10-07', sourceUrl: 'https://smashingmagazine.com/2026/10/n/' }),
    mk(2, { id: 'second', date: '2026-10-20', sourceUrl: 'https://www.smashingmagazine.com/2026/10/n' }),
  ]);
  assert.equal(canonicalId.get('second'), 'first');
});
