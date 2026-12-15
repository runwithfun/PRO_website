import React from 'react';
import { Link } from 'react-router-dom';

export default function ModernFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-black py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div>
            <p className="font-display text-lg font-bold text-white">P.R.O.</p>
            <p className="mt-2 max-w-sm text-sm text-gray-500">
              Digital sport statistics · AI coaching · Training history visualisation
            </p>
          </div>
          <div className="flex gap-12 text-sm">
            <div className="space-y-2">
              <Link to="/features" className="block text-gray-500 hover:text-white">Features</Link>
              <Link to="/about" className="block text-gray-500 hover:text-white">About</Link>
              <Link to="/faq" className="block text-gray-500 hover:text-white">FAQ</Link>
              <Link to="/mcp-connect" className="block text-gray-500 hover:text-white">Connect your AI assistant</Link>
              <Link to="/apple-health-mcp" className="block text-gray-500 hover:text-white">Apple Health MCP server</Link>
              <Link to="/best-apple-health-mcp-servers" className="block text-gray-500 hover:text-white">Apple Health MCP servers compared</Link>
              <Link to="/apple-health-sync" className="block text-gray-500 hover:text-white">Sync any tracker with Apple Health</Link>
              <Link to="/compare" className="block text-gray-500 hover:text-white">Compare AI coach apps</Link>
              <Link to="/whoop-alternative" className="block text-gray-500 hover:text-white">WHOOP alternative</Link>
              <Link to="/runna-alternative" className="block text-gray-500 hover:text-white">Runna alternative</Link>
              <Link to="/athlytic-alternative" className="block text-gray-500 hover:text-white">Athlytic alternative</Link>
              <Link to="/tools" className="block text-gray-500 hover:text-white">Free tools</Link>
              <Link to="/articles" className="block text-gray-500 hover:text-white">Articles</Link>
              <Link to="/analyze-apple-health-data-with-ai" className="block text-gray-500 hover:text-white">Analyze Apple Health with AI</Link>
              <Link to="/apple-health-ai-outside-us" className="block text-gray-500 hover:text-white">Apple Health AI outside the US</Link>
              <Link to="/what-is-a-good-hrv" className="block text-gray-500 hover:text-white">What is a good HRV?</Link>
              <Link to="/zone-2-calculator" className="block text-gray-500 hover:text-white">Zone 2 calculator</Link>
            </div>
            <div className="space-y-2">
              <Link to="/privacy" className="block text-gray-500 hover:text-white">Privacy</Link>
              <Link to="/terms" className="block text-gray-500 hover:text-white">Terms</Link>
              <Link to="/support" className="block text-gray-500 hover:text-white">Support</Link>
              <Link to="/changelog" className="block text-gray-500 hover:text-white">What’s new</Link>
              <a href="mailto:mail@proapp.uk" className="block text-gray-500 hover:text-white">Contact</a>
              <a
                href="https://apps.apple.com/us/app/p-r-o/id6749865568"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-500 hover:text-white"
              >
                App Store
              </a>
            </div>
          </div>
        </div>
        <p className="mt-10 text-center text-xs text-gray-600">© {year} P.R.O. · HAOTONG TECHNOLOGY (HK) CO., LIMITED</p>
      </div>
    </footer>
  );
}
