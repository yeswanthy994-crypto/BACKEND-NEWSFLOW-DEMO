import { useApp } from "../context/AppContext";
import { CATEGORIES, SOURCES } from "../data/mockData";

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const h = Math.floor(diff / 36e5);
  if (h < 1)  return "Just now";
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

function formatViews(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n;
}

export default function ArticleCard({ article, onClick, size = "normal" }) {
  const { toggleSave, isSaved, isRead } = useApp();
  const category = CATEGORIES.find(c => c.id === article.category_id);
  const source   = SOURCES.find(s => s.id   === article.source_id);

  const handleSave = (e) => {
    e.stopPropagation();
    toggleSave(article.id);
  };

  return (
    <div
      className={`article-card ${size} ${isRead(article.id) ? "read" : ""}`}
      onClick={() => onClick(article)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === "Enter" && onClick(article)}
    >
      {/* Image */}
      <div className="card-image-wrap">
        <img
          src={article.image_url}
          alt={article.title}
          className="card-image"
          loading="lazy"
        />
        <div className="card-image-overlay" />

        {/* Category badge */}
        {category && (
          <span className="card-badge" style={{ background: category.color }}>
            {category.icon} {category.name}
          </span>
        )}

        {/* Save button */}
        <button
          className={`card-save-btn ${isSaved(article.id) ? "saved" : ""}`}
          onClick={handleSave}
          title={isSaved(article.id) ? "Remove bookmark" : "Save article"}
        >
          {isSaved(article.id) ? "🔖" : "🏷️"}
        </button>

        {isRead(article.id) && <span className="read-badge">✓ Read</span>}
      </div>

      {/* Content */}
      <div className="card-body">
        <div className="card-meta">
          {source && <span className="card-source">{source.name}</span>}
          <span className="card-time">{timeAgo(article.published_at)}</span>
        </div>

        <h3 className="card-title">{article.title}</h3>

        {size !== "small" && (
          <p className="card-summary">{article.summary}</p>
        )}

        <div className="card-footer">
          <span className="card-read-time">⏱ {article.read_time} min read</span>
          <span className="card-views">👁 {formatViews(article.views)}</span>
        </div>
      </div>
    </div>
  );
}
