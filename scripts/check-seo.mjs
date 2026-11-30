// Check the static output crawlers receive, without executing the app.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ROUTES, REDIRECTS, NOINDEX_PATHS } from '../src/seo.js';
import { mcpDemo } from '../src/content/mcpDemo.js';
import { connectionSteps } from '../src/content/mcpGuides.js';
import { deviceGuides } from '../src/content/deviceGuides.js';
import { HUB_PATH } from '../src/content/appleHealthSync.js';
import { deviceChats, chatSteps, guideOf } from '../src/content/deviceChatgpt.js';
import { MCP_CATALOG, mcpTools } from '../src/content/mcpTools.js';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll("'", '&#x27;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
// FAQPage markup stays on these pages only; HowTo markup is gone everywhere.
const FAQ_SCHEMA = new Set(['/faq', '/mcp-connect', '/apple-health-mcp', '/apple-health-ai-outside-us', '/what-is-a-good-hrv', '/zone-2-calculator', '/apple-watch-readiness-score', HUB_PATH, '/best-apple-health-mcp-servers']);
const ROBOTS_NOINDEX = '<meta name="robots" content="noindex, follow" />';
for (const p of NOINDEX_PATHS) assert.ok(ROUTES.some(r => r.path === p && r.noindex), `${p}: noindex path without a route`);
for (const route of ROUTES) {
  const html = fs.readFileSync(path.join(dist, route.file), 'utf8');
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${route.path}: one h1`);
  assert.ok(html.includes(`<link rel="canonical" href="https://proapp.uk${route.path}"`), `${route.path}: canonical`);
  assert.ok(html.includes('<meta name="description" content="'), `${route.path}: description`);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json" data-seo-schema>([\s\S]*?)<\/script>/)?.[1])['@graph'];
  assert.equal(graph.find(n => n['@type'] === 'WebPage')?.url, `https://proapp.uk${route.path}`);
  const webPage = graph.find(n => n['@type'] === 'WebPage');
  assert.match(webPage.datePublished ?? '', /^\d{4}-\d{2}-\d{2}$/, `${route.path}: datePublished (add it to src/content/pageDates.js)`);
  if (webPage.dateModified) assert.ok(webPage.dateModified.slice(0, 10) >= webPage.datePublished, `${route.path}: dateModified before datePublished`);
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
  for (const match of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.has(match[1]), `${route.path}: missing anchor ${match[1]}`);
  }
  for (const match of html.matchAll(/(?:src|href)="(\/(?!\/)[^"#?]+)"/g)) {
    const file = match[1];
    if (ROUTES.some(r => r.path === file) || REDIRECTS.some(r => r.from === file)) continue;
    assert.ok(fs.existsSync(path.join(dist, file)), `${route.path}: missing local asset ${file}`);
  }
  if (route.device) {
    const guide = deviceGuides.find(g => g.id === route.device);
    for (const step of guide.steps) assert.ok(html.includes(escape(step.text)), `${route.path}: missing visible step ${step.title}`);
    assert.equal(graph.find(n => n['@type'] === 'BreadcrumbList').itemListElement.length, 3, `${route.path}: breadcrumbs`);
    assert.ok(!/<img\b/.test(html.match(/<main[\s>][\s\S]*<\/main>/)[0]), `${route.path}: guides use drawn mock-ups, not images`);
  }
  if (route.deviceChat) {
    const page = deviceChats.find(c => c.id === route.deviceChat);
    for (const step of chatSteps(page)) assert.ok(html.includes(escape(step.text)), `${route.path}: missing visible step ${step.title}`);
    assert.equal(graph.find(n => n['@type'] === 'BreadcrumbList').itemListElement.length, 3, `${route.path}: breadcrumbs`);
    const guide = fs.readFileSync(path.join(dist, ROUTES.find(r => r.path === guideOf(page).path).file), 'utf8');
    assert.ok(guide.includes(`href="${route.path}"`), `${guideOf(page).path} links to ${route.path}`);
  }
  assert.ok(!graph.some(n => n['@type'] === 'HowTo') && !html.includes('"HowTo"'), `${route.path}: no HowTo markup`);
  const faqPages = graph.filter(n => n['@type'] === 'FAQPage');
  assert.equal(faqPages.length, FAQ_SCHEMA.has(route.path) ? 1 : 0, `${route.path}: FAQPage markup only on the allowed pages`);
  if (route.faq === 'bestMcp' || route.path === HUB_PATH) {
    for (const question of faqPages[0].mainEntity) {
      assert.ok(html.includes(escape(question.name)) && html.includes(escape(question.acceptedAnswer.text)), `${route.path}: FAQ differs from visible answer: ${question.name}`);
    }
  }
  if (route.deviceChat || route.faq === 'bestMcp') {
    assert.equal(graph.find(n => n['@type'] === 'WebPage').dateModified, route.dateModified, `${route.path}: dateModified`);
  }
  if (route.path === HUB_PATH) {
    const list = graph.find(n => n['@type'] === 'ItemList');
    assert.deepEqual(list.itemListElement.map(i => i.url), deviceGuides.filter(g => !NOINDEX_PATHS.includes(g.path)).map(g => `https://proapp.uk${g.path}`), 'Hub ItemList has every indexable device guide');
    for (const guide of deviceGuides) assert.ok(html.includes(`href="${guide.path}"`), `Hub links to ${guide.path}`);
  }
  assert.equal(html.includes('name="robots"'), Boolean(route.noindex), `${route.path}: robots meta only on noindex pages`);
  if (route.noindex) {
    assert.ok(html.includes(ROBOTS_NOINDEX), `${route.path}: robots noindex, follow`);
    assert.ok(!sitemap.includes(`https://proapp.uk${route.path}</loc>`), `${route.path}: noindex page left out of the sitemap`);
  } else {
    assert.ok(sitemap.includes(`https://proapp.uk${route.path}</loc>`), `${route.path}: in sitemap`);
    // Sibling lists on indexable pages leave noindex pages out.
    const lists = html.match(/<section[^>]*class="[^"]*ag-others[^"]*"[\s\S]*?<\/section>/g) ?? [];
    for (const p of NOINDEX_PATHS) assert.ok(!lists.some(l => l.includes(`href="${p}"`)), `${route.path}: sibling list links to noindex ${p}`);
  }
  if (route.path === '/mcp-connect') {
    assert.equal(connectionSteps.length, 5);
    for (const step of connectionSteps) assert.ok(html.includes(step.text), `Missing visible instruction: ${step.title}`);
    const faq = faqPages[0];
    assert.equal(faq.mainEntity.length, 10);
    for (const question of faq.mainEntity) {
      assert.ok(html.includes(escape(question.name)), `Missing visible FAQ: ${question.name}`);
      assert.ok(html.includes(escape(question.acceptedAnswer.text)), `FAQ differs from visible answer: ${question.name}`);
    }
    for (const match of html.matchAll(/<img[^>]*src="([^"]+)"/g)) {
      assert.ok(match[1] === mcpDemo.poster || /^\/(chat-logos\/|mcp-guide\/pro-(?:icon-256|wordmark)\.png)/.test(match[1]), `Unexpected photo on connector page: ${match[1]}`);
    }
    const demo = graph.find(n => n['@type'] === 'VideoObject');
    assert.equal(demo?.contentUrl, `https://proapp.uk${mcpDemo.video}`);
    assert.equal(demo?.thumbnailUrl, `https://proapp.uk${mcpDemo.poster}`);
    assert.ok(ids.has('demo'), 'Demo has a shareable anchor');
    const player = html.match(/<video\b[^>]*>/)?.[0];
    assert.ok(player, 'Demo player is present in static HTML');
    assert.ok(player.includes('preload="none"'), 'Demo does not preload video');
    assert.ok(!/\bsrc=/.test(player), 'No video source before user interaction');
    assert.ok(!/\bautoplay\b/.test(player), 'Demo starts only on user request');
    assert.ok(sitemap.includes('https://proapp.uk/mcp-connect</loc>'));
    assert.ok(!sitemap.includes('/apple-health-chatgpt-claude'));
  }
}
for (const redirect of REDIRECTS) {
  const html = fs.readFileSync(path.join(dist, `${redirect.from.slice(1)}.html`), 'utf8');
  assert.ok(html.includes(`https://proapp.uk${redirect.to}`));
  assert.ok(html.includes('location.search + location.hash'));
}
const inventory = JSON.parse(fs.readFileSync(path.join(dist, 'mcp', 'tools.json'), 'utf8'));
assert.equal(inventory.version, MCP_CATALOG.version, 'tools.json: catalog version');
assert.deepEqual(inventory.tools.map(t => t.name), mcpTools.map(t => t.name), 'tools.json: same tools as the catalog');
for (const tool of inventory.tools) assert.equal(tool.inputSchema?.type, 'object', `tools.json: ${tool.name} input schema`);
// llms.txt is written by hand; fail the check when its tool summary falls behind the catalog.
const llms = fs.readFileSync(path.join(dist, 'llms.txt'), 'utf8');
assert.ok(llms.includes(`connector version ${MCP_CATALOG.version}`) && llms.includes(`${mcpTools.length} tools`), 'llms.txt: connector version and tool count match the catalog');
for (const file of ['.well-known/apple-app-site-association', 'apple-app-site-association', '404.html']) {
  assert.deepEqual(fs.readFileSync(path.join(root, 'public', file)), fs.readFileSync(path.join(dist, file)), `${file}: copied unchanged`);
}
console.log(`SEO checks passed: ${ROUTES.length} static pages, metadata, schema, links, connector content, redirect and protected files.`);
