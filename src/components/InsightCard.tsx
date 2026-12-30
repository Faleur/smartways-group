import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { type Article, findArticle, formatDate } from '../data/insights';

/* Featured article: portrait of the author on one side, title, excerpt, byline and a link to each language version. */
export function InsightCard({ article, headingLevel = 'h3' }: { article: Article; headingLevel?: 'h2' | 'h3' }) {
  const other = findArticle(article.translation);
  const Heading = headingLevel;
  return (
    <article className="sw-insight-card">
      <Link to={`/insights/${article.slug}`} className="sw-insight-media" tabIndex={-1} aria-hidden="true">
        <img src={article.authorImage} alt="" loading="lazy" />
      </Link>
      <div className="sw-insight-body">
        <p className="sw-insight-kicker" lang={article.lang}>
          {article.kicker}
        </p>
        <Heading className="sw-insight-title" lang={article.lang}>
          <Link to={`/insights/${article.slug}`}>{article.title}</Link>
        </Heading>
        <p className="sw-insight-excerpt" lang={article.lang}>
          {article.excerpt}
        </p>
        <p className="sw-insight-meta">
          <span className="notranslate" translate="no">
            {article.author}
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.date}>{formatDate(article.date, article.lang)}</time>
          <span aria-hidden="true">·</span>
          <span className="sw-insight-read">
            <Clock size={14} aria-hidden="true" /> {article.readMinutes} min
          </span>
        </p>
        <div className="sw-insight-actions">
          <Link to={`/insights/${article.slug}`} className="nv-btn">
            {article.lang === 'fr' ? 'Lire l’article' : 'Read the article'}
          </Link>
          {other && (
            <Link to={`/insights/${other.slug}`} className="nv-btn nv-btn--ghost notranslate" translate="no" lang={other.lang}>
              {other.lang === 'fr' ? 'Lire en français' : 'Read in English'}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
