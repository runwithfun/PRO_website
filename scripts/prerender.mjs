// Пререндер: каждый маршрут собирается в отдельный HTML с готовой разметкой.
//
// Раньше GitHub Pages отдавал любые адреса, кроме главной, через 404.html
// (статус 404), а в самом HTML был пустой <div id="root">. Поисковики и
// ИИ-краулеры (GPTBot, ClaudeBot, PerplexityBot JS не выполняют) видели пустой
// сайт. Теперь /features отдаётся из features.html со статусом 200 и текстом
// страницы прямо в HTML; в браузере React его гидрирует.
//
// Запуск после двух сборок (см. npm run build):
//   vite build                                   → dist/ (клиент)
//   vite build --ssr src/entry-server.jsx        → dist-ssr/ (рендер на Node)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://proapp.uk';
const APP_STORE = 'https://apps.apple.com/us/app/p-r-o/id6749865568';


const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const { render, ROUTES, REDIRECTS, structuredData } = await import(pathToFileURL(path.join(ROOT, 'dist-ssr', 'entry-server.js')).href);
// Preload основных шрифтов (латиница): DM Sans — текст, Syne — заголовки.
// Имена файлов с хэшем Vite, поэтому ищем их в dist/assets.
const fontPreloads = fs
  .readdirSync(path.join(DIST, 'assets'))
  .filter((f) => /^(dm-sans|syne)-latin-wght-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ');
// CSS встраиваем в каждую страницу: без отдельного блокирующего запроса
// первая отрисовка на мобильной сети наступает на один круг раньше.
let template = fs
  .readFileSync(path.join(DIST, 'index.html'), 'utf8')
  .replace('</head>', `  ${fontPreloads}\n  </head>`);
template = template.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/, (m, href) => {
  const css = fs.readFileSync(path.join(DIST, href)).toString();
  return `<style>${css}</style>`;
});
if (!template.includes('<style>')) throw new Error('prerender: не нашёл <link rel="stylesheet"> для встраивания CSS');

// Факты о приложении берём из App Store при сборке, чтобы разметка не
// расходилась со стором (версия, даты, продавец, скриншоты). Без сети —
// разметка без этих полей.
async function appStoreFacts() {
  try {
    const res = await fetch('https://itunes.apple.com/lookup?id=6749865568&country=us', {
      signal: AbortSignal.timeout(8000),
    });
    const app = (await res.json()).results?.[0];
    if (!app) return {};
    return {
      softwareVersion: app.version,
      datePublished: app.releaseDate?.slice(0, 10),
      dateModified: app.currentVersionReleaseDate?.slice(0, 10),
      operatingSystem: app.minimumOsVersion ? `iOS ${app.minimumOsVersion} or later` : undefined,
      screenshot: app.screenshotUrls?.slice(0, 4),
      seller: app.sellerName,
    };
  } catch {
    return {};
  }
}
const store = await appStoreFacts();
console.log(`App Store: версия ${store.softwareVersion ?? '—'}, продавец ${store.seller ?? '—'}`);

function jsonLd(route) {
  return `<script type="application/ld+json" data-seo-schema>${JSON.stringify(structuredData(route, store)).replace(/</g, '\\u003c')}</script>`;
}

function head(route) {
  const url = `${SITE}${route.path}`;
  return [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...(route.noindex ? ['<meta name="robots" content="noindex, follow" />'] : []),
    '<meta name="apple-itunes-app" content="app-id=6749865568" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="P.R.O." />',
    '<meta property="og:locale" content="en_GB" />',
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}${route.image ?? "/og.jpg"}" />`,
    '<meta property="og:image:width" content="1200" />',
    `<meta property="og:image:height" content="${route.imageHeight ?? 650}" />`,
    `<meta property="og:image:alt" content="${esc(route.imageAlt ?? 'P.R.O. — AI coach and training stats for Apple Health')}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    jsonLd(route),
  ].join('\n    ');
}

for (const route of ROUTES) {
  const html = template
    .replace(/<title>[\s\S]*?<\/title>\s*<meta name="description"[^>]*>/, head(route))
    .replace('<div id="root"></div>', `<div id="root">${await render(route.path)}</div>`);
  if (!html.includes('rel="canonical"')) throw new Error('index.html: не нашёл <title> + description');
  fs.writeFileSync(path.join(DIST, route.file), html);
  console.log(`${route.path} → ${route.file} (${(html.length / 1024).toFixed(0)} КБ)`);
}

// /mcp/tools.json: the tool catalog (src/content/mcpTools.js) plus input schemas and annotations
// from the saved live tools/list. Refresh mcpToolsLive.json after every connector release.
{
  const { MCP_CATALOG, mcpTools, permissionLabels } = await import(pathToFileURL(path.join(ROOT, 'src/content/mcpTools.js')).href);
  const live = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/mcpToolsLive.json'), 'utf8'));
  const liveByName = new Map(live.tools.map((t) => [t.name, t]));
  const names = (list) => list.map((t) => t.name).sort().join(',');
  if (live.serverInfo?.version !== MCP_CATALOG.version) throw new Error(`tools.json: catalog ${MCP_CATALOG.version}, live snapshot ${live.serverInfo?.version}`);
  if (names(mcpTools) !== names(live.tools)) throw new Error(`tools.json: catalog tools differ from the live snapshot\n${names(mcpTools)}\n${names(live.tools)}`);
  const inventory = {
    server: MCP_CATALOG.server,
    version: MCP_CATALOG.version,
    updated: MCP_CATALOG.updated,
    transport: 'streamable-http',
    auth: 'oauth2.1',
    price: 'free',
    docs: `${SITE}/apple-health-mcp`,
    changelog: `${SITE}/changelog`,
    permissions: permissionLabels,
    tools: mcpTools.map((t) => {
      const l = liveByName.get(t.name);
      return {
        name: t.name,
        title: t.title,
        summary: t.what,
        description: l.description,
        access: t.access,
        readOnly: l.annotations?.readOnlyHint ?? null,
        permission: t.permission,
        annotations: l.annotations,
        inputSchema: l.inputSchema,
      };
    }),
  };
  fs.mkdirSync(path.join(DIST, 'mcp'), { recursive: true });
  fs.writeFileSync(path.join(DIST, 'mcp', 'tools.json'), `${JSON.stringify(inventory, null, 1)}\n`);
  console.log(`/mcp/tools.json: ${inventory.tools.length} tools, version ${inventory.version}`);
}

// GitHub Pages cannot set HTTP status redirects. A static canonical redirect
// preserves old inbound links; an HTTP 301 can additionally be set at Cloudflare.
for (const { from, to } of REDIRECTS) {
  const url = `${SITE}${to}`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>P.R.O. connector guide</title><link rel="canonical" href="${url}"><meta http-equiv="refresh" content="0;url=${url}"><script>location.replace(${JSON.stringify(to)} + location.search + location.hash)</script></head><body><p>The guide has moved. <a href="${url}">Connect P.R.O. to your AI assistant</a>.</p></body></html>`;
  fs.writeFileSync(path.join(DIST, `${from.slice(1)}.html`), html);
}

// sitemap.xml — только из реальных маршрутов, чтобы не было адресов с 404.
//
// lastmod меняется, только когда реально изменился текст страницы: сравниваем
// текст <main> (+ title/description) новой сборки с тем, что сейчас на сайте.
// Шапка и футер общие для всех страниц — их правка не повод отмечать
// обновлёнными все страницы разом.
// Совпал — оставляем прежний lastmod из живого sitemap, нет — ставим текущее
// время. Если сайт недоступен (локальная сборка без сети) — дата последнего
// коммита по исходникам страницы. Дату сборки Google считает недостоверной.
const textHash = (html) =>
  crypto
    .createHash('sha256')
    .update(
      [
        html.match(/<title>[\s\S]*?<\/title>/)?.[0] ?? '',
        html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '',
        html.match(/<main[\s>][\s\S]*<\/main>/)?.[0] ?? html,
      ]
        .join(' ')
        .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, ' ')
        .replace(/<[^>]+>/g, ' ')
        // Cloudflare на живом сайте подменяет e-mail на «[email protected]» — не считаем это изменением.
        .replace(/\[email&#160;protected\]|\[email protected\]|[\w.+-]+@[\w-]+\.[\w.]+/g, 'EMAIL')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .digest('hex');

async function fetchText(url) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

// Все даты в sitemap — в UTC, в одном формате.
const utc = (d) => d.toISOString().replace(/\.\d{3}Z$/, '+00:00');

function gitDate(route) {
  try {
    const d = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...(route.sources ?? ['src', 'index.html'])], {
      cwd: ROOT,
      encoding: 'utf8',
    }).trim();
    if (d) return utc(new Date(d));
  } catch {}
  return utc(new Date());
}

const liveSitemap = await fetchText(`${SITE}/sitemap.xml`);
const liveLastmod = new Map(
  [...(liveSitemap ?? '').matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => [m[1], m[2]]),
);
const now = utc(new Date());
const entries = [];
for (const route of ROUTES) {
  if (route.noindex) continue;
  const url = `${SITE}${route.path}`;
  const live = await fetchText(url);
  let mod;
  if (live && liveLastmod.has(url)) {
    const fresh = fs.readFileSync(path.join(DIST, route.file), 'utf8');
    mod = textHash(live) === textHash(fresh) ? utc(new Date(liveLastmod.get(url))) : now;
  } else if (liveSitemap) {
    // Сайт доступен, а страницы в sitemap ещё нет — она новая, публикуется сейчас.
    mod = now;
  } else {
    mod = gitDate(route);
  }
  entries.push(`  <url><loc>${url}</loc><lastmod>${mod}</lastmod></url>`);
  console.log(`sitemap ${route.path}: ${mod}`);
}
fs.writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`,
);

fs.rmSync(path.join(ROOT, 'dist-ssr'), { recursive: true, force: true });
