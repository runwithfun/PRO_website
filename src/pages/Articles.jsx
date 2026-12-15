import { Link } from 'react-router-dom';
import { ARTICLES_HUB, articles } from '../content/articles';
import './mcp-connect.css';
import './assistant-guide.css';
import './tools.css';
import './articles.css';

export default function Articles() {
  return (
    <div className="mcp-page tool-page ar-page">
      <header className="connect-intro connect-wrap">
        <nav className="ag-crumbs" aria-label="Breadcrumb">
          <Link to="/">P.R.O.</Link>
          <span aria-hidden="true">/</span>
          <span>Articles</span>
        </nav>
        <p className="connect-eyebrow">FROM THE TEAM</p>
        <h1 className="font-display font-extrabold tool-h1 hero-in">{ARTICLES_HUB.h1}</h1>
        <div className="ag-answer">
          <p>{ARTICLES_HUB.lead}</p>
        </div>
      </header>

      <section className="connect-wrap connect-section" aria-labelledby="all-articles">
        <h2 id="all-articles" className="sr-only">All articles</h2>
        <ul className="ar-index">
          {articles.map((a) => (
            <li key={a.id}>
              <Link to={a.path}>
                <time dateTime={a.published}>{a.publishedLabel}</time>
                <strong>{a.h1}</strong>
                <span>{a.teaser}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="connect-end">
          <p>P.R.O. provides fitness and wellness information, not medical advice.</p>
          <div>
            <Link to="/mcp-connect">Connect your AI assistant ↗</Link>
            <Link to="/analyze-apple-health-data-with-ai">Analyze Apple Health with AI ↗</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
