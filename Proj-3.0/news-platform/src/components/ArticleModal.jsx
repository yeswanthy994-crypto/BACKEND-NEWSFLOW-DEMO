import { useEffect } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES, SOURCES } from "../data/mockData";

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const h = Math.floor(diff / 36e5);
  if (h < 1)  return "Just now";
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export default function ArticleModal({ article, onClose }) {
  const { toggleSave, isSaved, markRead } = useApp();
  const category = CATEGORIES.find(c => c.id === article.category_id);
  const source   = SOURCES.find(s => s.id   === article.source_id);

  // Mark as read + prevent body scroll
  useEffect(() => {
    markRead(article.id);
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [article.id, markRead]);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const paragraphs = article.content.split("\n\n").filter(Boolean);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={e => e.stopPropagation()}>

        {/* Header controls */}
        <div className="modal-topbar">
          <button className="modal-close-btn" onClick={onClose}>✕ Close</button>
          <div className="modal-actions">
            <button
              className={`modal-save-btn ${isSaved(article.id) ? "saved" : ""}`}
              onClick={() => toggleSave(article.id)}
            >
              {isSaved(article.id) ? "🔖 Saved" : "🏷️ Save"}
            </button>
          </div>
        </div>

        {/* Hero image */}
        <div className="modal-hero">
          <img src={article.image_url} alt={article.title} className="modal-hero-img" />
          <div className="modal-hero-overlay" />
          {category && (
            <span className="modal-category-badge" style={{ background: category.color }}>
              {category.icon} {category.name}
            </span>
          )}
        </div>

        {/* Article content */}
        <div className="modal-content">
          <h1 className="modal-title">{article.title}</h1>

          <div className="modal-byline">
            {source && (
              <span className="modal-source">
                <span className="source-dot" style={{ background: "#6366f1" }} />
                {source.name}
              </span>
            )}
            {article.author && <span className="modal-author">by {article.author}</span>}
            <span className="modal-time">{timeAgo(article.published_at)}</span>
            <span className="modal-readtime">⏱ {article.read_time} min read</span>
          </div>

          {/* Summary lead */}
          <p className="modal-lead">{article.summary}</p>

          {/* Body paragraphs */}
          <div className="modal-body">
            {paragraphs.map((p, i) => (
              <p key={i} className="modal-paragraph">{p}</p>
            ))}
          </div>

          {/* Tags */}
          {article.tags?.length > 0 && (
            <div className="modal-tags">
              {article.tags.map(tag => (
                <span key={tag} className="modal-tag">#{tag}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
