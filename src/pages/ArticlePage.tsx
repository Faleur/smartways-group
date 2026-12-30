import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Languages, Linkedin } from 'lucide-react';
import { findArticle, formatDate } from '../data/insights';
import { LINKEDIN_NEWSLETTER_URL, SITE_URL, setPageMeta } from '../lib/seo';

/* One article of SmartWays Insights. The French version is marked translate="no" so the site's
   Google Translate switcher never machine-translates the author's own French text. */
export function ArticlePage() {
  const { slug } = useParams();
  const article = findArticle(slug);
  const other = article ? findArticle(article.translation) : undefined;

  useEffect(() => {
    if (!article) return;
    return setPageMeta({
      title: `${article.title} | SmartWays Group`,
      description: article.excerpt,
      path: `/insights/${article.slug}`,
      image: article.ogImage,
    });
  }, [article]);

  if (!article) return <Navigate to="/insights" replace />;

  const fr = article.lang === 'fr';
  const t = {
    back: fr ? 'Toutes les publications' : 'All insights',
    by: fr ? 'Par' : 'By',
    read: fr ? 'min de lecture' : 'min read',
    switchTo: fr ? 'Read in English' : 'Lire en français',
    share: fr ? 'Partager sur LinkedIn' : 'Share on LinkedIn',
    subscribe: fr ? 'S’abonner à la newsletter LinkedIn' : 'Subscribe to our LinkedIn newsletter',
    talk: fr ? 'Échanger avec notre équipe' : 'Talk to our team',
    ctaTitle: fr ? 'Construisons ces partenariats ensemble' : 'Let’s build these partnerships together',
    ctaText: fr
      ? 'Fabricants d’équipements, entreprises de services techniques : parlons de vos clients et de vos équipements en RDC.'
      : 'Equipment manufacturers and industrial service companies: let’s talk about your customers and installed base in the DRC.',
  };
  const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${SITE_URL}/insights/${article.slug}`)}`;

  return (
    <article
      className={`sw-article${fr ? ' notranslate' : ''}`}
      lang={article.lang}
      translate={fr ? 'no' : undefined}
    >
      <header className="sw-article-head">
        <div className="sw-article-head-inner">
          <Link to="/insights" className="sw-article-back">
            <ArrowLeft size={16} aria-hidden="true" /> {t.back}
          </Link>
          <p className="sw-article-kicker">
            <span className="notranslate" translate="no">SmartWays</span> Insights · {article.kicker}
          </p>
          <h1 className="sw-article-title">{article.title}</h1>
          <p className="sw-article-meta">
            <span>
              {t.by}{' '}
              <strong className="notranslate" translate="no">
                {article.author}
              </strong>
              , {article.role}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.date}>{formatDate(article.date, article.lang)}</time>
            <span aria-hidden="true">·</span>
            <span className="sw-insight-read">
              <Clock size={14} aria-hidden="true" /> {article.readMinutes} {t.read}
            </span>
          </p>
          {other && (
            <Link to={`/insights/${other.slug}`} className="sw-article-lang notranslate" translate="no" lang={other.lang} hrefLang={other.lang}>
              <Languages size={16} aria-hidden="true" /> {t.switchTo}
            </Link>
          )}
        </div>
      </header>

      <figure className="sw-article-figure">
        <img src={article.image} alt={article.imageAlt} />
      </figure>

      <div className="sw-article-body">
        <p className="sw-article-lead">{article.lead}</p>
        {article.blocks.map((b, i) => {
          if (b.type === 'h2') return <h2 key={i} dangerouslySetInnerHTML={{ __html: b.html }} />;
          if (b.type === 'quote')
            return (
              <blockquote key={i} className="sw-article-quote">
                <p dangerouslySetInnerHTML={{ __html: b.html }} />
              </blockquote>
            );
          if (b.type === 'note') return <p key={i} className="sw-article-note" dangerouslySetInnerHTML={{ __html: b.html }} />;
          if (b.type === 'sources') return <p key={i} className="sw-article-sources" dangerouslySetInnerHTML={{ __html: b.html }} />;
          return <p key={i} dangerouslySetInnerHTML={{ __html: b.html }} />;
        })}

        <div className="sw-article-share">
          <a href={shareUrl} target="_blank" rel="noopener noreferrer" className="nv-btn nv-btn--ghost">
            <Linkedin size={16} aria-hidden="true" /> {t.share}
          </a>
          {LINKEDIN_NEWSLETTER_URL && (
            <a href={LINKEDIN_NEWSLETTER_URL} target="_blank" rel="noopener noreferrer" className="nv-btn">
              {t.subscribe}
            </a>
          )}
        </div>
      </div>

      <aside className="sw-article-cta">
        <h2>{t.ctaTitle}</h2>
        <p>{t.ctaText}</p>
        <Link to="/contact?topic=commercial" className="nv-btn">
          {t.talk}
        </Link>
      </aside>
    </article>
  );
}
