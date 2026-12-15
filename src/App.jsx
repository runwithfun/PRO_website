import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ROUTES } from './seo';
import { structuredData } from './structuredData';
import Home from './pages/Home';
import Features from './pages/Features';
import FAQ from './pages/FAQ';
import PrivacyPolicy from './pages/PrivacyPolicy';
import AboutUs from './pages/AboutUs';
import AppleHealthMcp from './pages/AppleHealthMcp';
import AssistantGuide from './pages/AssistantGuide';
import GoodHrv from './pages/GoodHrv';
import Zone2Calculator from './pages/Zone2Calculator';
import AppleWatchReadiness from './pages/AppleWatchReadiness';
import OutsideUs from './pages/OutsideUs';
import Tools from './pages/Tools';
import AnalyzeAppleHealth from './pages/AnalyzeAppleHealth';
import AppleHealthMcpServer from './pages/AppleHealthMcpServer';
import BestMcpServers from './pages/BestMcpServers';
import { assistantGuides } from './content/assistantGuides';
import AppleHealthSync from './pages/AppleHealthSync';
import DeviceGuide from './pages/DeviceGuide';
import { deviceGuides } from './content/deviceGuides';
import DeviceChatgpt from './pages/DeviceChatgpt';
import { deviceChats } from './content/deviceChatgpt';
import { HUB_PATH } from './content/appleHealthSync';
import Compare from './pages/Compare';
import Alternative from './pages/Alternative';
import { alternatives } from './content/alternatives';
import Terms from './pages/Terms';
import Support from './pages/Support';
import Changelog from './pages/Changelog';
import Articles from './pages/Articles';
import Article from './pages/Article';
import { articles } from './content/articles';
import ModernNav from './components/ModernNav';
import ModernFooter from './components/ModernFooter';
import ScrollToTop from './components/ScrollToTop';

// При переходах внутри сайта меняем заголовок вкладки; при первой загрузке
// он уже стоит в пререндеренном HTML.
function DocumentTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const route = ROUTES.find((r) => r.path === pathname);
    if (!route) return;
    document.title = route.title;
    const set = (selector, attribute, value) => {
      let element = document.head.querySelector(selector);
      if (!element) return;
      element.setAttribute(attribute, value);
    };
    set('meta[name="description"]', 'content', route.description);
    set('link[rel="canonical"]', 'href', `https://proapp.uk${route.path}`);
    document.head.querySelector('meta[name="robots"]')?.remove();
    if (route.noindex) document.head.insertAdjacentHTML('beforeend', '<meta name="robots" content="noindex, follow">');
    set('meta[property="og:title"]', 'content', route.title);
    set('meta[property="og:description"]', 'content', route.description);
    set('meta[property="og:url"]', 'content', `https://proapp.uk${route.path}`);
    set('meta[property="og:image"]', 'content', `https://proapp.uk${route.image ?? '/og.jpg'}`);
    set('meta[property="og:image:height"]', 'content', String(route.imageHeight ?? 650));
    set('meta[property="og:image:alt"]', 'content', route.imageAlt ?? 'P.R.O. — AI coach and training stats for Apple Health');
    const schema = document.querySelector('script[data-seo-schema]');
    if (schema) {
      const previous = JSON.parse(schema.textContent)['@graph'];
      const app = previous.find(node => node['@type'] === 'MobileApplication') ?? {};
      const org = previous.find(node => node['@type'] === 'Organization') ?? {};
      schema.textContent = JSON.stringify(structuredData(route, { ...app, seller: org.legalName }));
    }
  }, [pathname]);
  return null;
}

function LegacyConnectorRedirect() {
  const { search, hash } = useLocation();
  return <Navigate to={{ pathname: '/mcp-connect', search, hash }} replace />;
}

// Разметка и маршруты без роутера: в браузере их оборачивает BrowserRouter,
// при пререндере (src/entry-server.jsx) — StaticRouter.
export function AppShell() {
  return (
    <>
      <ScrollToTop />
      <DocumentTitle />
      <div className="min-h-screen bg-black font-sans text-white">
        <ModernNav />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/mcp-connect" element={<AppleHealthMcp />} />
            <Route path="/apple-health-chatgpt-claude" element={<LegacyConnectorRedirect />} />
            {assistantGuides.map((g) => <Route key={g.id} path={g.path} element={<AssistantGuide id={g.id} />} />)}
            <Route path="/compare" element={<Compare />} />
            {alternatives.map((a) => <Route key={a.id} path={a.path} element={<Alternative id={a.id} />} />)}
            <Route path={HUB_PATH} element={<AppleHealthSync />} />
            {deviceGuides.map((g) => <Route key={g.id} path={g.path} element={<DeviceGuide id={g.id} />} />)}
            {deviceChats.map((c) => <Route key={c.id} path={c.path} element={<DeviceChatgpt id={c.id} />} />)}
            <Route path="/what-is-a-good-hrv" element={<GoodHrv />} />
            <Route path="/zone-2-calculator" element={<Zone2Calculator />} />
            <Route path="/apple-watch-readiness-score" element={<AppleWatchReadiness />} />
            <Route path="/apple-health-ai-outside-us" element={<OutsideUs />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/analyze-apple-health-data-with-ai" element={<AnalyzeAppleHealth />} />
            <Route path="/apple-health-mcp" element={<AppleHealthMcpServer />} />
            <Route path="/best-apple-health-mcp-servers" element={<BestMcpServers />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/support" element={<Support />} />
            <Route path="/changelog" element={<Changelog />} />
            <Route path="/articles" element={<Articles />} />
            {articles.map((a) => <Route key={a.id} path={a.path} element={<Article id={a.id} />} />)}
          </Routes>
        </main>
        <ModernFooter />
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
