import { faq } from './content/faq.js';
import { mcpFaq } from './content/mcpFaq.js';
import { assistantGuides } from './content/assistantGuides.js';
import { hrvFaq } from './content/hrv.js';
import { zone2Faq } from './content/zone2.js';
import { readinessFaq } from './content/readiness.js';
import { outsideUsFaq } from './content/outsideUs.js';
import { ahmFaq } from './content/appleHealthMcp.js';
import { bestMcpFaq } from './content/bestMcpServers.js';
import { mcpDemo } from './content/mcpDemo.js';
import { deviceGuides } from './content/deviceGuides.js';
import { deviceChats, guideOf } from './content/deviceChatgpt.js';
import { HUB_PATH, hubFaq } from './content/appleHealthSync.js';
import { alternatives } from './content/alternatives.js';
import { changelog } from './content/changelog.js';
import { ARTICLES_PATH, articles } from './content/articles.js';
import { CHATGPT_PLUGIN } from './content/deviceChatgpt.js';
import { isNoindex } from './seo.js';
import { PUBLISHED, DEVICE_GUIDES_PUBLISHED, isoDate } from './content/pageDates.js';
import { CHECKED as AG_CHECKED } from './content/assistantGuides.js';
import { CHECKED as OUTSIDE_CHECKED } from './content/outsideUs.js';
import { AHM_CHECKED } from './content/appleHealthMcp.js';
import { REVIEWED as HRV_REVIEWED } from './content/hrv.js';
import { REVIEWED as ZONE2_REVIEWED } from './content/zone2.js';
import { REVIEWED as READINESS_REVIEWED } from './content/readiness.js';
import { CHECKED as ALT_CHECKED } from './content/alternatives.js';
const SITE = 'https://proapp.uk';
const APP_STORE = 'https://apps.apple.com/us/app/p-r-o/id6749865568';
// Official P.R.O. listings elsewhere, so search engines tie them to this site.
const SAME_AS = [APP_STORE, CHATGPT_PLUGIN, 'https://github.com/runwithfun/pro-mcp', 'https://cursor.directory/plugins/pro-apple-health'];

export function structuredData(route, store = {}) {
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#org`,
      name: 'P.R.O.',
      alternateName: ['PRO app', 'P.R.O. — Performance · Records · Optimisation'],
      url: `${SITE}/`,
      logo: `${SITE}/favicon.png`,
      ...(store.seller && { legalName: store.seller }),
      sameAs: SAME_AS,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'P.R.O.',
      inLanguage: 'en',
      publisher: { '@id': `${SITE}/#org` },
    },
    {
      '@type': 'MobileApplication',
      '@id': `${SITE}/#app`,
      name: 'P.R.O.',
      alternateName: ['P.R.O. AI Coach for Apple Health', 'P.R.O. app', 'P.R.O. Apple Health MCP'],
      sameAs: SAME_AS,
      description:
        'iOS sport statistics app with an AI coach: syncs with Apple Health and any device that writes to it, builds widget dashboards, analyses training history across 50+ sports and answers training questions with your real data. Connects to ChatGPT and Claude via MCP.',
      applicationCategory: 'HealthApplication',
      operatingSystem: store.operatingSystem ?? 'iOS 18.5 or later',
      ...(store.softwareVersion && { softwareVersion: store.softwareVersion }),
      ...(store.datePublished && { datePublished: store.datePublished }),
      ...(store.dateModified && { dateModified: store.dateModified }),
      ...(store.screenshot?.length && { screenshot: store.screenshot }),
      url: `${SITE}/`,
      installUrl: APP_STORE,
      downloadUrl: APP_STORE,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': `${SITE}/#org` },
    },
  ];
  const ag = route.assistant && assistantGuides.find((g) => g.id === route.assistant);
  const dg = route.device && deviceGuides.find((g) => g.id === route.device);
  const dc = route.deviceChat && deviceChats.find((c) => c.id === route.deviceChat);
  const dcGuide = dc && guideOf(dc);
  const article = route.article && articles.find((a) => a.id === route.article);
  if (route.path === HUB_PATH) {
    const indexedGuides = deviceGuides.filter((g) => !isNoindex(g.path));
    graph.push({
      '@type': 'ItemList', '@id': `${SITE}${HUB_PATH}#devices`,
      name: 'How to sync fitness trackers with Apple Health',
      numberOfItems: indexedGuides.length,
      itemListElement: indexedGuides.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: `How to sync ${g.name} with Apple Health`, url: `${SITE}${g.path}` })),
    });
  }
  // FAQPage only where the route sets `faq` in src/seo.js; other pages keep their visible FAQ without markup.
  if (route.faq) {
    const items = { appleHealthSync: hubFaq, mcp: mcpFaq, hrv: hrvFaq, zone2: zone2Faq, readiness: readinessFaq, outsideUs: outsideUsFaq, appleHealthMcp: ahmFaq, bestMcp: bestMcpFaq }[route.faq] ?? faq;
    graph.push({
      '@type': 'FAQPage',
      mainEntity: items.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }
  if (route.path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: dg || route.path === HUB_PATH
        ? [
            { '@type': 'ListItem', position: 1, name: 'P.R.O.', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: 'Apple Health sync', item: `${SITE}${HUB_PATH}` },
            ...(dg ? [{ '@type': 'ListItem', position: 3, name: dg.name, item: `${SITE}${route.path}` }] : []),
          ]
        : dc
        ? [
            { '@type': 'ListItem', position: 1, name: 'P.R.O.', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: `${dcGuide.name} and Apple Health`, item: `${SITE}${dcGuide.path}` },
            { '@type': 'ListItem', position: 3, name: `${dcGuide.name} to ChatGPT`, item: `${SITE}${route.path}` },
          ]
        : ag
        ? [
            { '@type': 'ListItem', position: 1, name: 'P.R.O.', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: 'Connect AI assistants', item: `${SITE}/mcp-connect` },
            { '@type': 'ListItem', position: 3, name: ag.name, item: `${SITE}${route.path}` },
          ]
        : article
        ? [
            { '@type': 'ListItem', position: 1, name: 'P.R.O.', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE}${ARTICLES_PATH}` },
            { '@type': 'ListItem', position: 3, name: article.h1, item: `${SITE}${route.path}` },
          ]
        : route.path === ARTICLES_PATH
        ? [
            { '@type': 'ListItem', position: 1, name: 'P.R.O.', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE}${ARTICLES_PATH}` },
          ]
        : [
            { '@type': 'ListItem', position: 1, name: 'P.R.O.', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: route.title.split(' — ')[0], item: `${SITE}${route.path}` },
          ],
    });
  }
  if (route.path === ARTICLES_PATH) {
    graph.push({
      '@type': 'ItemList', '@id': `${SITE}${ARTICLES_PATH}#list`,
      name: 'P.R.O. articles',
      numberOfItems: articles.length,
      itemListElement: articles.map((a, i) => ({
        '@type': 'ListItem', position: i + 1, name: a.h1, url: `${SITE}${a.path}`,
      })),
    });
  }
  if (article) {
    graph.push({
      '@type': 'Article',
      '@id': `${SITE}${route.path}#article`,
      headline: article.h1,
      description: route.description,
      datePublished: article.published,
      dateModified: article.published,
      author: { '@id': `${SITE}/#org` },
      publisher: { '@id': `${SITE}/#org` },
      mainEntityOfPage: { '@id': `${SITE}${route.path}#webpage` },
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#app` },
    });
  }
  if (route.path === '/mcp-connect') {
    graph.push({
      '@type': 'VideoObject', '@id': `${SITE}/mcp-connect#demo-video`,
      name: mcpDemo.title, description: mcpDemo.description,
      thumbnailUrl: `${SITE}${mcpDemo.poster}`, contentUrl: `${SITE}${mcpDemo.video}`,
      url: `${SITE}/mcp-connect#demo`, uploadDate: mcpDemo.uploadDate,
      duration: mcpDemo.duration, inLanguage: 'en',
      isPartOf: { '@id': `${SITE}/mcp-connect#webpage` },
      about: { '@id': `${SITE}/#app` }, publisher: { '@id': `${SITE}/#org` },
    });
  }
  graph.push({
    '@type': 'WebPage', '@id': `${SITE}${route.path}#webpage`, url: `${SITE}${route.path}`,
    name: route.title, description: route.description, inLanguage: 'en',
    isPartOf: { '@id': `${SITE}/#website` },
    datePublished: PUBLISHED[route.path] ?? (dg ? DEVICE_GUIDES_PUBLISHED : undefined),
    // dateModified equals the "Checked" date shown on the page.
    ...(ag?.builtIn && { dateModified: isoDate(ag.builtIn.checked || AG_CHECKED) }),
    ...(ag && !ag.builtIn && ag.checked && { dateModified: isoDate(ag.checked) }),
    ...(route.path === '/apple-health-ai-outside-us' && { dateModified: isoDate(OUTSIDE_CHECKED) }),
    ...(route.path === '/apple-health-mcp' && { dateModified: isoDate(AHM_CHECKED) }),
    ...(route.path === '/what-is-a-good-hrv' && { dateModified: isoDate(HRV_REVIEWED) }),
    ...(route.path === '/zone-2-calculator' && { dateModified: isoDate(ZONE2_REVIEWED) }),
    ...(route.path === '/apple-watch-readiness-score' && { dateModified: isoDate(READINESS_REVIEWED) }),
    ...(alternatives.some((a) => a.path === route.path) && { dateModified: isoDate(ALT_CHECKED) }),
    ...(route.path === '/what-is-a-good-hrv' && { author: { '@id': `${SITE}/#org` } }),
    ...(route.path === '/mcp-connect' && { about: { '@id': `${SITE}/#app` }, hasPart: { '@id': `${SITE}/mcp-connect#demo-video` } }),
    ...(ag && { about: { '@id': `${SITE}/#app` } }),
    ...(dg && { dateModified: dg.checked }),
    ...(dc && { about: { '@id': `${SITE}/#app` } }),
    ...(route.path === HUB_PATH && { mainEntity: { '@id': `${SITE}${HUB_PATH}#devices` } }),
    ...(route.path === ARTICLES_PATH && { mainEntity: { '@id': `${SITE}${ARTICLES_PATH}#list` } }),
    ...(article && { mainEntity: { '@id': `${SITE}${route.path}#article` }, author: { '@id': `${SITE}/#org` } }),
    ...(route.dateModified && { dateModified: route.dateModified }),
    ...(route.path === '/changelog' && { about: { '@id': `${SITE}/#app` }, dateModified: [changelog[0].date, PUBLISHED['/changelog']].sort().at(-1) }),
  });
  return { '@context': 'https://schema.org', '@graph': graph };
}
