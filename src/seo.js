import { assistantGuides } from './content/assistantGuides.js';
import { deviceGuides } from './content/deviceGuides.js';
import { HUB_PATH, hubTitle, hubDescription, guideDescription, deviceTitle } from './content/appleHealthSync.js';
import { alternatives } from './content/alternatives.js';
import { deviceChats, DEVICE_CHAT_CHECKED } from './content/deviceChatgpt.js';
import { BEST_MCP_UPDATED_ISO, bestMcpAll } from './content/bestMcpServers.js';
import { ARTICLES_HUB, ARTICLES_PATH, articles } from './content/articles.js';
// Title и description каждой страницы. Используют и пререндер
// (scripts/prerender.mjs, через src/entry-server.jsx), и браузер — чтобы
// заголовок вкладки менялся при переходах внутри сайта.
// sources — исходники страницы для lastmod в sitemap (по умолчанию весь src).
export const ROUTES = [
  {
    path: '/',
    file: 'index.html',
    title: 'P.R.O. App for Apple Health: AI Coach & Free MCP for ChatGPT, Claude',
    description:
      'P.R.O. is a free iPhone app with an Apple Health MCP connector for ChatGPT and Claude, an AI coach and dashboards. Works with Apple Watch, Garmin, WHOOP or any device.',
  },
  {
    path: '/features',
    file: 'features.html',
    title: 'Features — P.R.O. AI Coach for Apple Health',
    description:
      'What P.R.O. does: a free MCP connector for ChatGPT and Claude, widget dashboards, 50+ sports, training plans and an AI coach built on your Apple Health data.',
  },
  {
    path: '/faq',
    file: 'faq.html',
    title: 'FAQ — P.R.O. AI Coach for Apple Health',
    description:
      'Answers about P.R.O.: how the AI coach uses your Apple Health data, supported devices, privacy, availability and support — plus free coaching tips.',
    faq: true,
    sources: ['src/pages/FAQ.jsx', 'src/content/faq.js', 'src/components/TuyoFaq.jsx', 'src/components/FaqCoachTips.jsx', 'src/components/FaqLockerRoom.jsx'],
  },
  {
    path: '/about',
    file: 'about.html',
    title: 'About P.R.O. — Training History Is Everything',
    description:
      'Why we build P.R.O.: tools for athletes who want every session counted, every trend visible and every decision backed by real data — not guesswork.',
  },
  {
    path: '/privacy',
    file: 'privacy.html',
    title: 'Privacy Policy — P.R.O.',
    description:
      'How P.R.O. handles your data: Apple Health access, the AI coach, the MCP connector for AI assistants, what is stored and shared, and your rights.',
    sources: ['src/pages/PrivacyPolicy.jsx', 'src/components/LegalPage.jsx', 'src/content/privacyPolicy.js'],
  },
  {
    path: '/terms',
    file: 'terms.html',
    title: 'Terms of Service — P.R.O.',
    description:
      'Terms for the P.R.O. app, its AI coach and the MCP connector: App Store subscriptions, acceptable use, AI disclaimers and account deletion.',
    sources: ['src/pages/Terms.jsx', 'src/components/LegalPage.jsx', 'src/content/terms.js'],
  },
  {
    path: '/support',
    file: 'support.html',
    title: 'Support — P.R.O.',
    description:
      'Contact P.R.O. support at mail@proapp.uk and fix common issues: connecting AI assistants, revoking access, missing data, account deletion, subscriptions.',
    sources: ['src/pages/Support.jsx', 'src/content/support.js'],
  },
  {
    path: '/mcp-connect',
    file: 'mcp-connect.html',
    title: 'Connect Apple Health to Your AI Assistant via MCP — P.R.O.',
    description:
      'Connect Apple Health to ChatGPT, Claude, Gemini, Perplexity, Codex, Grok or Manus with the free P.R.O. MCP connector. Five steps, about two minutes.',
    faq: 'mcp',
    image: '/mcp-guide/social.jpg',
    imageHeight: 630,
    imageAlt: 'P.R.O. connects Apple Health to ChatGPT, Claude, Gemini, Perplexity, Codex, Grok and Manus',
    sources: ['src/pages/AppleHealthMcp.jsx', 'src/pages/mcp-connect.css', 'src/components/mcp', 'scripts/generate-mcp-social.mjs', 'src/content/mcpGuides.js', 'src/content/mcpFaq.js', 'src/content/mcpTools.js', 'src/content/mcpToolsLive.json', 'src/content/mcpDemo.js', 'public/demo', 'public/mcp-guide'],
  },
  ...assistantGuides.map((g) => ({
    path: g.path,
    file: `${g.path.slice(1)}.html`,
    title: g.title,
    description: g.description,
    assistant: g.id,
    sources: ['src/pages/AssistantGuide.jsx', 'src/pages/assistant-guide.css', 'src/content/assistantGuides.js', 'src/content/mcpGuides.js', `media/mcp/${g.id}`],
  })),
  {
    path: HUB_PATH,
    file: `${HUB_PATH.slice(1)}.html`,
    title: hubTitle,
    description: hubDescription,
    faq: 'appleHealthSync',
    sources: ['src/pages/AppleHealthSync.jsx', 'src/pages/device-guide.css', 'src/components/DeviceSync.jsx', 'src/content/appleHealthSync.js', 'src/content/deviceGuides.js'],
  },
  ...deviceGuides.map((g) => ({
    path: g.path,
    file: `${g.path.slice(1)}.html`,
    title: deviceTitle(g),
    description: guideDescription(g),
    device: g.id,
    sources: ['src/pages/DeviceGuide.jsx', 'src/pages/device-guide.css', 'src/components/DeviceSync.jsx', 'src/content/appleHealthSync.js', 'src/content/deviceGuides.js'],
  })),
  ...deviceChats.map((c) => ({
    path: c.path,
    file: `${c.path.slice(1)}.html`,
    title: c.title,
    description: c.description,
    deviceChat: c.id,
    dateModified: DEVICE_CHAT_CHECKED,
    sources: ['src/pages/DeviceChatgpt.jsx', 'src/pages/device-guide.css', 'src/content/deviceChatgpt.js', 'src/content/deviceGuides.js'],
  })),
  {
    path: '/what-is-a-good-hrv',
    file: 'what-is-a-good-hrv.html',
    title: 'Good HRV on Apple Watch: About 30–70 ms at 25–34, by Age',
    description:
      'A typical Apple Watch HRV (SDNN) is about 30–70 ms at 25–34 and about 18–45 ms at 55–64. Chart by age and sex, SDNN vs RMSSD, and a free checker for your baseline.',
    faq: 'hrv',
    sources: ['src/pages/GoodHrv.jsx', 'src/content/hrv.js', 'src/pages/tools.css'],
  },
  {
    path: '/zone-2-calculator',
    file: 'zone-2-calculator.html',
    title: 'Zone 2 Heart Rate Calculator: Karvonen, MAF — P.R.O.',
    description:
      'Free Zone 2 calculator: compare 60–70% of max HR, Tanaka, Gulati, Karvonen and MAF side by side, see Zone 2 by age and set your zones on Apple Watch.',
    faq: 'zone2',
    sources: ['src/pages/Zone2Calculator.jsx', 'src/content/zone2.js', 'src/pages/tools.css'],
  },
  {
    path: '/tools',
    file: 'tools.html',
    title: 'Free Apple Health Tools: HRV Checker, Zone 2, Readiness, AI',
    description:
      'Free tools for Apple Health data: HRV by age checker, Zone 2 heart rate calculator, readiness on any Apple Watch, and a free MCP connector for ChatGPT and Claude.',
    sources: ['src/pages/Tools.jsx', 'src/components/FreeTools.jsx'],
  },
  {
    path: '/analyze-apple-health-data-with-ai',
    file: 'analyze-apple-health-data-with-ai.html',
    title: 'Analyze Apple Health Data with AI: 5 Ways Compared (2026)',
    description:
      'Ask ChatGPT, Claude or Grok about your Apple Health data: a free MCP connector, built-in features (US only), export uploads, apps and local servers compared.',
    dateModified: '2026-11-26',
    sources: ['src/pages/AnalyzeAppleHealth.jsx', 'src/content/analyzeAppleHealth.js'],
  },
  {
    path: '/apple-watch-readiness-score',
    file: 'apple-watch-readiness-score.html',
    title: 'Apple Watch Readiness Score on Older Watches — P.R.O.',
    description:
      'Apple’s Readiness is only on Series 12 and Ultra 4. Get a free readiness read on older watches in ChatGPT or Claude via MCP, or in the app with Pro.',
    faq: 'readiness',
    sources: ['src/pages/AppleWatchReadiness.jsx', 'src/content/readiness.js', 'src/pages/tools.css'],
  },
  {
    path: '/apple-health-ai-outside-us',
    file: 'apple-health-ai-outside-us.html',
    title: 'ChatGPT Health in Europe? Connect Apple Health Anyway',
    description:
      'ChatGPT Health and Claude’s Apple Health are US only. Connect Apple Health from the UK, EU, Canada or India with the free P.R.O. MCP connector.',
    faq: 'outsideUs',
    sources: ['src/pages/OutsideUs.jsx', 'src/content/outsideUs.js', 'src/pages/tools.css', 'src/pages/assistant-guide.css'],
  },
  {
    path: '/apple-health-mcp',
    file: 'apple-health-mcp.html',
    title: 'Free Apple Health MCP Server for Claude, ChatGPT & Cursor',
    description:
      'Hosted HealthKit MCP for Claude, ChatGPT, Cursor, Codex, Grok, Perplexity and Gemini. Add https://mcp.proapp.uk, sign in, done. No export.xml, free.',
    faq: 'appleHealthMcp',
    sources: ['src/pages/AppleHealthMcpServer.jsx', 'src/pages/apple-health-mcp.css', 'src/content/appleHealthMcp.js', 'src/content/mcpTools.js', 'src/content/mcpToolsLive.json'],
  },
  {
    path: '/changelog',
    file: 'changelog.html',
    title: 'What’s New in P.R.O. — App and MCP Connector Changelog',
    description:
      'Release notes for the P.R.O. iPhone app and its free MCP connector for ChatGPT, Claude and other assistants, newest first, with versions and dates.',
    sources: ['src/pages/Changelog.jsx', 'src/pages/changelog.css', 'src/content/changelog.js'],
  },
  {
    path: ARTICLES_PATH,
    file: 'articles.html',
    title: ARTICLES_HUB.title,
    description: ARTICLES_HUB.description,
    sources: ['src/pages/Articles.jsx', 'src/pages/Article.jsx', 'src/pages/articles.css', 'src/content/articles.js', 'media/articles'],
  },
  ...articles.map((a) => ({
    path: a.path,
    file: `${a.path.slice(1)}.html`,
    title: a.title,
    description: a.description,
    dateModified: a.published,
    article: a.id,
    sources: ['src/pages/Article.jsx', 'src/pages/articles.css', 'src/content/articles.js', 'media/articles'],
  })),
  {
    path: '/best-apple-health-mcp-servers',
    file: 'best-apple-health-mcp-servers.html',
    title: `${bestMcpAll.length} Apple Health MCP Servers Compared (2026): Free, Hosted, Local`,
    description:
      'P.R.O., telo, Wellness Project, freddy, Fulcra, Shape, HealthAPI, Marrow, Vaultbeat, Health MCP and open-source servers compared: price, computer, best use.',
    faq: 'bestMcp',
    dateModified: BEST_MCP_UPDATED_ISO,
    sources: ['src/pages/BestMcpServers.jsx', 'src/pages/apple-health-mcp.css', 'src/content/bestMcpServers.js'],
  },
  ...alternatives.map((a) => ({
    path: a.path,
    file: `${a.path.slice(1)}.html`,
    title: a.title,
    description: a.description,
    sources: ['src/pages/Alternative.jsx', 'src/pages/alternatives.css', 'src/content/alternatives.js'],
  })),
  {
    path: '/compare',
    file: 'compare.html',
    title: 'P.R.O. vs Athlytic, Bevel, WHOOP & Runna: AI Coach Apps',
    description:
      'Compare AI coach apps on MCP, price, hardware, plans and recovery: P.R.O. vs Athlytic, Bevel, WHOOP, Gentler Streak, Runna and ChatGPT Health.',
    sources: ['src/pages/Compare.jsx', 'src/content/compare.js'],
  },
];

// Pages that stay live and linked but out of search: the prerender adds a robots
// noindex meta, the sitemap skips them and sibling lists on indexable pages leave them out.
export const NOINDEX_PATHS = [
  '/garmin-to-chatgpt', '/whoop-to-chatgpt', '/oura-to-chatgpt',
  '/apple-health-cherry-studio', '/apple-health-manus', '/apple-health-superhuman',
  '/athlytic-alternative', '/tools',
  '/coros-apple-health', '/polar-apple-health',
  '/strava-apple-health', '/myfitnesspal-apple-health', '/fitbit-apple-health', '/wahoo-apple-health',
];
export const isNoindex = (path) => NOINDEX_PATHS.includes(path);
for (const route of ROUTES) if (isNoindex(route.path)) route.noindex = true;

export const REDIRECTS = [{ from: '/apple-health-chatgpt-claude', to: '/mcp-connect' }];
