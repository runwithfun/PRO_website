import { Link } from 'react-router-dom';
import Picture from '../components/ui/Picture';
import { ARTICLES_PATH, articles, articleById } from '../content/articles';
import './mcp-connect.css';
import './assistant-guide.css';
import './tools.css';
import './articles.css';

function Shot({ image, lazy = true }) {
  if (!image) return null;
  const cls = [
    'ag-shot',
    'ar-shot',
    image.phone && 'is-phone',
    image.wide && 'is-wide',
  ].filter(Boolean).join(' ');
  return (
    <figure className={cls}>
      <Picture
        src={image.src}
        alt={image.alt}
        sizes={image.phone ? '(max-width: 700px) 70vw, 320px' : image.wide ? '(max-width: 900px) 92vw, 860px' : '(max-width: 700px) 92vw, 720px'}
        lazy={lazy}
      />
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}

function sectionId(h2) {
  return h2.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function Section({ section, first }) {
  const id = section.h2 ? sectionId(section.h2) : undefined;
  return (
    <section className="connect-wrap connect-section tool-prose ar-section" aria-labelledby={id}>
      {section.h2 && <h2 id={id}>{section.h2}</h2>}
      {(section.paragraphs || []).map((p) => <p key={p}>{p}</p>)}
      {section.quote && <blockquote className="ar-quote">{section.quote}</blockquote>}
      {section.list && <ul>{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}
      {section.numbered && (
        <ol className="ar-steps">
          {section.numbered.map((step) => (
            <li key={step.title}>
              <strong>{step.title}</strong>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      )}
      <Shot image={section.image} lazy={!first} />
      <Shot image={section.image2} />
      {(section.paragraphsAfter || []).map((p) => <p key={p}>{p}</p>)}
    </section>
  );
}

export default function Article({ id }) {
  const page = articleById(id);
  const others = articles.filter((a) => a.id !== id);
  const cta = page.cta;

  return (
    <div className="mcp-page tool-page ar-page">
      <header className="connect-intro connect-wrap">
        <nav className="ag-crumbs" aria-label="Breadcrumb">
          <Link to="/">P.R.O.</Link>
          <span aria-hidden="true">/</span>
          <Link to={ARTICLES_PATH}>Articles</Link>
          <span aria-hidden="true">/</span>
          <span>{page.h1.length > 42 ? `${page.h1.slice(0, 40)}…` : page.h1}</span>
        </nav>
        <p className="connect-eyebrow">{page.eyebrow}</p>
        <h1 className="font-display font-extrabold tool-h1 hero-in">{page.h1}</h1>
        <div className="ag-answer hero-fade" style={{ animationDelay: '80ms' }}>
          {page.lead.map((p) => <p key={p}>{p}</p>)}
        </div>
        <p className="tool-reviewed">
          Published {page.publishedLabel}
          {' · '}
          <a href={page.medium} target="_blank" rel="noopener">Also on Medium</a>
        </p>
      </header>

      {page.sections.map((section, i) => (
        <Section key={section.h2 || i} section={section} first={i === 0} />
      ))}

      <section className="connect-wrap connect-section">
        <div className="tool-cta">
          <p><strong>P.R.O.</strong> {cta.text}</p>
          {cta.href
            ? <a className="tool-btn" href={cta.href} target="_blank" rel="noopener">{cta.label}</a>
            : <Link className="tool-btn" to={cta.to}>{cta.label}</Link>}
          {cta.secondary && (
            <p className="ar-cta-secondary">
              <Link to={cta.secondary.to}>{cta.secondary.label}</Link>
            </p>
          )}
        </div>
      </section>

      <section className="connect-wrap connect-section ag-others" aria-labelledby="more-articles">
        <h2 id="more-articles">More articles</h2>
        <ul className="ar-more">
          {others.map((a) => (
            <li key={a.id}>
              <Link to={a.path}>
                <span className="ar-more-date"><time dateTime={a.published}>{a.publishedLabel}</time></span>
                <strong>{a.h1}</strong>
              </Link>
            </li>
          ))}
        </ul>
        <div className="connect-end">
          <p>P.R.O. provides fitness and wellness information, not medical advice.</p>
          <div>
            <Link to={ARTICLES_PATH}>All articles ↗</Link>
            <Link to="/mcp-connect">Connect your AI assistant ↗</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
