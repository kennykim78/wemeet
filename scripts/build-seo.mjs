import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { normalizeSourceUrl } from './check-duplicates.mjs';
import { SITE_URL, MAIN_PAGES, ORG, INDEXNOW_KEY } from './seo-config.mjs';

const projectRoot = dirname(dirname(fileURLToPath(import.meta.url)));

export function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function abs(path) {
  if (/^https?:\/\//i.test(path)) return path;
  return SITE_URL + (path.startsWith('/') ? path : '/' + path);
}

export function jsonLd(obj) {
  // Escape '<' so a value containing "</script>" can't break out of the script block.
  const json = JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');
  return '<script type="application/ld+json">\n' + json + '\n</script>';
}

export function articleJsonLd(post, canonical) {
  return jsonLd({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    inLanguage: 'ko',
    author: { '@type': 'Organization', name: ORG.name, url: SITE_URL + '/' },
    publisher: {
      '@type': 'Organization',
      name: ORG.name,
      logo: { '@type': 'ImageObject', url: abs(ORG.logo) },
    },
    mainEntityOfPage: canonical,
    keywords: (post.tags || []).join(', '),
    isBasedOn: post.sourceUrl,
  });
}

export function breadcrumbJsonLd(post, canonical) {
  return jsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Insights', item: abs('/insights.html') },
      { '@type': 'ListItem', position: 2, name: post.title, item: canonical },
    ],
  });
}

const CAT_LABEL = { design: 'Design', ai: 'AI' };
const catLabel = (c) => CAT_LABEL[c] || (c ? String(c).toUpperCase() : '');
const fmtDate = (d) => {
  const p = String(d || '').split('-');
  return p.length === 3 ? p.join('.') : String(d || '');
};

// Mirrors js/insights.js renderDetail() inner markup so existing CSS applies.
export function articleInnerHtml(post) {
  const tags = (post.tags || [])
    .map((t) => '<span class="tag">#' + esc(t) + '</span>')
    .join('');
  return (
    '<div class="insight-head">' +
    '<div class="card-meta"><span class="card-cat" data-cat="' + esc(post.category) + '">' +
    esc(catLabel(post.category)) + '</span>' +
    '<span class="card-date">' + esc(fmtDate(post.date)) + '</span></div>' +
    '<h1 class="insight-title">' + esc(post.title) + '</h1>' +
    (tags ? '<div class="insight-tags">' + tags + '</div>' : '') +
    '</div>' +
    '<div class="insight-body">' + (post.bodyHtml || '<p>' + esc(post.summary) + '</p>') + '</div>' +
    '<div class="insight-source-box">' +
    '<p>이 글은 아래 원문을 바탕으로 Wemeet이 한국어로 요약·정리한 큐레이션입니다.</p>' +
    '<a href="' + esc(post.sourceUrl) + '" target="_blank" rel="noopener noreferrer nofollow">' +
    '원문 보기 — ' + esc(post.source || post.sourceUrl) + ' ↗</a>' +
    '</div>'
  );
}

export const ARCHIVE_PAGE_SIZE = 30;
const LIST_PAGE_CARDS = 20;
const insightPath = (id) => '/insight/' + id + '/';
const archivePath = (n) => (n === 1 ? '/insight/' : '/insight/page/' + n + '/');

// all: one entry per id. canonicalId: id -> id of the earliest post sharing its sourceUrl.
// listed: canonical posts only, newest first (what sitemap, archive and related links use).
export function indexPosts(posts) {
  const all = [...new Map(posts.map((p) => [p.id, p])).values()];
  const oldestFirst = all.slice().sort(
    (a, b) => String(a.date).localeCompare(String(b.date)) || String(a.id).localeCompare(String(b.id))
  );
  const bySource = new Map();
  const canonicalId = new Map();
  for (const p of oldestFirst) {
    const source = p.sourceUrl && normalizeSourceUrl(p.sourceUrl);
    if (source && !bySource.has(source)) bySource.set(source, p.id);
    canonicalId.set(p.id, source ? bySource.get(source) : p.id);
  }
  const listed = oldestFirst.filter((p) => canonicalId.get(p.id) === p.id).reverse();
  return { all, listed, canonicalId };
}

// Newer + older neighbour (so articles form an unbroken chain) plus up to 4 closest by tags/category.
export function relatedPosts(post, listed) {
  const at = listed.findIndex((p) => p.id === post.id);
  const picked = at < 0 ? [] : [listed[at - 1], listed[at + 1]].filter(Boolean);
  const taken = new Set([post.id, ...picked.map((p) => p.id)]);
  const tags = new Set(post.tags || []);
  const score = (p) =>
    (p.tags || []).filter((t) => tags.has(t)).length * 2 + (p.category === post.category ? 1 : 0);
  const similar = listed
    .filter((p) => !taken.has(p.id) && score(p) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 4);
  return picked.concat(similar);
}

const linkItem = (p) =>
  '<li><a href="' + insightPath(p.id) + '">' + esc(p.title) + '</a> ' +
  '<span class="card-date">' + esc(fmtDate(p.date)) + '</span></li>';

function relatedHtml(related) {
  return (
    '<nav class="insight-related" aria-label="관련 글" style="margin-top:3rem;line-height:1.9">' +
    '<h2>함께 읽기 좋은 인사이트</h2>' +
    '<ul>' + related.map(linkItem).join('') + '</ul>' +
    '<p><a href="/insight/">전체 인사이트 글 보기 →</a></p>' +
    '</nav>'
  );
}

// Fills the insight.html shell with per-page head tags and article markup. Static pages
// need neither insights.js nor its data file, so both script tags are dropped.
function fillShell(template, { title, head, article, after = '', globals = '', label }) {
  // Existing social/title metas to strip (we inject fresh per-page versions below).
  const stripKeys = ['og:title', 'og:description', 'og:image', 'og:type', 'twitter:title', 'twitter:description'];

  let html = template;
  // 1) base tag so root-relative assets resolve from /insight/...
  html = html.replace(/<head>/i, '<head>\n<base href="/" />');
  // 2) title
  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => '<title>' + esc(title) + '</title>');
  // 3) strip existing social/title metas (tolerant of multi-line tags), then inject fresh set
  for (const key of stripKeys) {
    const re = new RegExp('<meta\\b[^>]*(?:property|name)="' + key + '"[^>]*>', 'gi');
    html = html.replace(re, '');
  }
  // Strip any existing canonical (the SPA shell has one pointing at the list page).
  html = html.replace(/<link\b[^>]*rel="canonical"[^>]*>/gi, '');
  html = html.replace(/<\/head>/i, () => head.join('\n') + '\n</head>');
  // 4) server-render the article (fail loudly if the template changed)
  const articleRe = /(<article[^>]*id="insightArticle"[^>]*>)[\s\S]*?(<\/article>)/i;
  if (!articleRe.test(html)) {
    throw new Error('renderInsightPage: #insightArticle not found in template for ' + label);
  }
  html = html.replace(articleRe, (_, open, close) => open + article + close + after);
  html = html.replace(/<script\b[^>]*src="\/?js\/insights(?:-data)?\.js"[^>]*><\/script>/gi, '');
  if (globals) html = html.replace(/<\/body>/i, () => '<script>' + globals + '</script>\n</body>');
  return html;
}

function socialHead(title, description, canonical, type) {
  return [
    '<meta name="description" content="' + esc(description) + '" />',
    '<meta property="og:title" content="' + esc(title) + '" />',
    '<meta property="og:description" content="' + esc(description) + '" />',
    '<meta property="og:type" content="' + type + '" />',
    '<meta property="og:url" content="' + canonical + '" />',
    '<meta property="og:image" content="' + abs(ORG.image) + '" />',
    '<meta name="twitter:title" content="' + esc(title) + '" />',
    '<meta name="twitter:description" content="' + esc(description) + '" />',
    '<link rel="canonical" href="' + canonical + '" />',
  ];
}

export function renderInsightPage(post, template, { related = [], canonicalId = post.id } = {}) {
  const canonical = abs(insightPath(canonicalId));
  const title = post.title + ' — Wemeet Insights';
  return fillShell(template, {
    title,
    head: [
      ...socialHead(title, post.summary, canonical, 'article'),
      articleJsonLd(post, canonical),
      breadcrumbJsonLd(post, canonical),
    ],
    article: articleInnerHtml(post),
    after: related.length ? '\n' + relatedHtml(related) : '',
    globals: 'window.__INSIGHT_PRERENDERED__=true;window.__INSIGHT_ID__=' + JSON.stringify(post.id) + ';',
    label: post.id,
  });
}

// Crawlable hub: every article is reachable through plain <a> links within two clicks.
export function renderArchivePages(listed, template) {
  const total = Math.max(1, Math.ceil(listed.length / ARCHIVE_PAGE_SIZE));
  return Array.from({ length: total }, (_, i) => {
    const n = i + 1;
    const path = archivePath(n);
    const suffix = n === 1 ? '' : ' (' + n + '페이지)';
    const title = '인사이트 전체 글' + suffix + ' — Wemeet Insights';
    const description = 'Wemeet이 한국어로 정리한 디자인·AI 인사이트 전체 글 목록' + suffix + '.';
    const pager = Array.from({ length: total }, (_, j) =>
      j + 1 === n
        ? '<strong aria-current="page">' + n + '</strong>'
        : '<a href="' + archivePath(j + 1) + '">' + (j + 1) + '</a>'
    ).join(' · ');
    const article =
      '<div class="insight-head"><h1 class="insight-title">인사이트 전체 글' + esc(suffix) + '</h1></div>' +
      '<div class="insight-body"><ul>' +
      listed.slice(i * ARCHIVE_PAGE_SIZE, n * ARCHIVE_PAGE_SIZE).map(linkItem).join('') +
      '</ul><nav aria-label="페이지 이동">' + pager + '</nav></div>';
    const html = fillShell(template, {
      title,
      head: socialHead(title, description, abs(path), 'website'),
      article,
      label: path,
    });
    return { path, html };
  });
}

// Server-renders the newest cards into insights.html (js/insights.js redraws the grid on load)
// and adds a permanent link to the archive outside the grid.
export function injectInsightsList(html, listed) {
  const gridRe = /<ul id="insightsGrid">\s*<\/ul>/;
  if (!gridRe.test(html)) throw new Error('injectInsightsList: empty #insightsGrid not found');
  const cards = listed.slice(0, LIST_PAGE_CARDS).map((p) =>
    '<li class="insight-card no-thumb"><a href="' + insightPath(p.id) + '"><div class="card-body">' +
    '<div class="card-meta"><span class="card-cat" data-cat="' + esc(p.category) + '">' +
    esc(catLabel(p.category)) + '</span><span class="card-date">' + esc(fmtDate(p.date)) + '</span></div>' +
    '<h3 class="card-title">' + esc(p.title) + '</h3>' +
    '<p class="card-summary">' + esc(p.summary) + '</p></div></a></li>'
  ).join('');
  return html.replace(
    gridRe,
    () => '<ul id="insightsGrid">' + cards + '</ul>\n' +
      '<p class="insights-archive-link"><a href="/insight/">전체 인사이트 글 보기 →</a></p>'
  );
}

// js/insights.js redraws the list from this data, so it must match what the server rendered.
export function renderInsightsData(listed) {
  return 'window.INSIGHTS = ' + JSON.stringify(listed) + ';\n';
}

export function renderSitemap(posts) {
  const today = posts.reduce((m, p) => (p.date > m ? p.date : m), '2026-01-01');
  const urls = [];
  for (const pg of MAIN_PAGES) {
    const lastmod = pg.path === '/insights.html' || pg.path === '/' ? today : '';
    urls.push(
      '  <url><loc>' + abs(pg.path) + '</loc>' +
        (lastmod ? '<lastmod>' + lastmod + '</lastmod>' : '') +
        '<changefreq>' + pg.changefreq + '</changefreq>' +
        '<priority>' + pg.priority + '</priority></url>'
    );
  }
  for (const p of indexPosts(posts).listed) {
    urls.push(
      '  <url><loc>' + abs('/insight/' + p.id + '/') + '</loc>' +
        '<lastmod>' + p.date + '</lastmod>' +
        '<changefreq>monthly</changefreq><priority>0.6</priority></url>'
    );
  }
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.join('\n') +
    '\n</urlset>\n'
  );
}

export function renderRobots() {
  const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'anthropic-ai', 'PerplexityBot', 'CCBot', 'Google-Extended'];
  const lines = ['User-agent: *', 'Allow: /', ''];
  for (const bot of aiBots) {
    lines.push('User-agent: ' + bot, 'Allow: /', '');
  }
  lines.push('Sitemap: ' + abs('/sitemap.xml'), '');
  return lines.join('\n');
}

export function renderLlms(posts) {
  const recent = indexPosts(posts).listed.slice(0, 20);
  const out = [];
  out.push('# Wemeet');
  out.push('');
  out.push('> ' + ORG.name + ' (' + ORG.legalName + ') — ' + ORG.description);
  out.push('');
  out.push('## 서비스 (Services)');
  out.push(ORG.knowsAbout.join(', '));
  out.push('');
  out.push('## 연락 / 문의');
  out.push('- Email: ' + ORG.email + ' · Tel: ' + ORG.telephone);
  out.push('- 컨설팅: ' + abs('/consulting.html'));
  out.push('');
  out.push('## 주요 페이지');
  for (const pg of MAIN_PAGES) out.push('- ' + abs(pg.path));
  out.push('');
  out.push('## 최근 인사이트');
  for (const p of recent) {
    out.push('- [' + p.title + '](' + abs('/insight/' + p.id + '/') + ') — ' + (p.summary || ''));
  }
  out.push('');
  return out.join('\n');
}

function readPosts() {
  const jsonPath = join(projectRoot, 'data', 'insights.json');
  return JSON.parse(readFileSync(jsonPath, 'utf8'));
}

export function main(distDir = join(projectRoot, 'dist')) {
  const posts = readPosts();
  const templatePath = join(distDir, 'insight.html');
  if (!existsSync(templatePath)) {
    throw new Error('Missing ' + templatePath + ' — run vite build first.');
  }
  const template = readFileSync(templatePath, 'utf8');

  const { all, listed, canonicalId } = indexPosts(posts);
  let pageCount = 0;
  for (const post of all) {
    const outDir = join(distDir, 'insight', post.id);
    mkdirSync(outDir, { recursive: true });
    const html = renderInsightPage(post, template, {
      related: relatedPosts(post, listed),
      canonicalId: canonicalId.get(post.id),
    });
    writeFileSync(join(outDir, 'index.html'), html);
    pageCount += 1;
  }
  for (const page of renderArchivePages(listed, template)) {
    const outDir = join(distDir, ...page.path.split('/').filter(Boolean));
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, 'index.html'), page.html);
  }
  const listPath = join(distDir, 'insights.html');
  writeFileSync(listPath, injectInsightsList(readFileSync(listPath, 'utf8'), listed));
  mkdirSync(join(distDir, 'js'), { recursive: true });
  writeFileSync(join(distDir, 'js', 'insights-data.js'), renderInsightsData(listed));
  writeFileSync(join(distDir, 'sitemap.xml'), renderSitemap(posts));
  writeFileSync(join(distDir, 'robots.txt'), renderRobots());
  writeFileSync(join(distDir, 'llms.txt'), renderLlms(posts));
  writeFileSync(join(distDir, INDEXNOW_KEY + '.txt'), INDEXNOW_KEY + '\n');
  console.log('SEO: ' + pageCount + ' insight pages + sitemap/robots/llms written to ' + distDir);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
