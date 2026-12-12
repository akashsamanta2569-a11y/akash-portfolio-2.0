import { BookOpen, Calendar, ExternalLink } from "lucide-react";
import { ARTICLES, type ArticleItem } from "../data/articles";

interface ArticlesProps {
  items?: ArticleItem[];
}

export default function Articles({ items = ARTICLES }: ArticlesProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section id="articles" className="articles-section">
      <div className="wrap section-pad">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">WRITING // TECHNICAL ARTICLES</span>
            <h2 className="section-heading">
              Technical <br />
              <span className="heading-italic">Articles.</span>
            </h2>
          </div>
          <p className="section-head-desc">
            Published engineering notes, architecture breakdowns, and applied machine learning write-ups.
          </p>
        </div>

        <div className="articles-grid">
          {items.map((article) => (
            <article key={article.id} className="article-card">
              <div className="article-meta">
                <span className="article-platform">
                  <BookOpen size={14} />
                  <span>{article.platform}</span>
                </span>
                <span className="article-date">
                  <Calendar size={13} />
                  <span>{article.publicationDate}</span>
                </span>
              </div>

              <h3 className="article-title">{article.title}</h3>
              <p className="article-description">{article.description}</p>

              <div className="article-footer">
                <a
                  href={article.articleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-details-trigger"
                >
                  <span>Read Article</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
