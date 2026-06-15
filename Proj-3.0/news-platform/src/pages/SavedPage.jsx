import { useState } from "react";
import { useApp } from "../context/AppContext";
import { ARTICLES } from "../data/mockData";
import ArticleCard from "../components/ArticleCard";
import ArticleModal from "../components/ArticleModal";

export default function SavedPage() {
  const { savedArticles } = useApp();
  const [selected, setSelected] = useState(null);

  const saved = ARTICLES.filter(a => savedArticles.includes(a.id));

  return (
    <div className="page saved-page">
      <section className="section-header-block">
        <h1 className="page-title">Saved Articles</h1>
        <p className="page-subtitle">Your personal reading list</p>
      </section>

      {saved.length === 0 ? (
        <div className="explore-empty">
          <span style={{ fontSize: 64 }}>🔖</span>
          <h3>Nothing saved yet</h3>
          <p>Tap the 🏷️ bookmark icon on any article to save it here.</p>
        </div>
      ) : (
        <>
          <div className="section-header">
            <h2 className="section-title">Your Reading List</h2>
            <span className="result-count">{saved.length} articles</span>
          </div>
          <div className="articles-grid">
            {saved.map(a => (
              <ArticleCard key={a.id} article={a} onClick={setSelected} />
            ))}
          </div>
        </>
      )}

      {selected && (
        <ArticleModal article={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
