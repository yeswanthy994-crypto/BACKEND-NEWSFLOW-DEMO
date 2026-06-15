import { useState } from "react";
import { useFeatured, useArticles, useCategories } from "../hooks/useData";
import ArticleCard from "../components/ArticleCard";
import ArticleModal from "../components/ArticleModal";

function Spinner() {
  return <div className="spinner"><div className="spin-ring" /></div>;
}

export default function HomePage() {
  const { data: featured, loading: fl } = useFeatured();
  const { data: latest,   loading: ll } = useArticles({ page: 1, limit: 8 });
  const { data: cats }                  = useCategories();
  const [selected, setSelected] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const { data: filtered, loading: ql } = useArticles({
    category: activeCategory,
    limit: 8,
  });

  const displayArticles = activeCategory ? filtered?.articles : latest?.articles;
  const displayLoading  = activeCategory ? ql : ll;

  return (
    <div className="page home-page">

      {/* ── Hero: featured articles ─────────────────────── */}
      <section className="section-hero">
        <div className="section-header">
          <h2 className="section-title">Top Stories</h2>
          <span className="section-tag">Featured</span>
        </div>

        {fl ? <Spinner /> : (
          <div className="hero-grid">
            {featured?.slice(0, 3).map((a, i) => (
              <ArticleCard
                key={a.id}
                article={a}
                onClick={setSelected}
                size={i === 0 ? "large" : "normal"}
              />
            ))}
          </div>
        )}
      </section>

      {/* ── Category filter bar ─────────────────────────── */}
      {cats && (
        <section className="section-categories">
          <div className="category-bar">
            <button
              className={`cat-pill ${!activeCategory ? "active" : ""}`}
              onClick={() => setActiveCategory(null)}
            >
              🔥 All
            </button>
            {cats.map(c => (
              <button
                key={c.id}
                className={`cat-pill ${activeCategory === c.id ? "active" : ""}`}
                style={activeCategory === c.id ? { background: c.color, color: "#fff" } : {}}
                onClick={() => setActiveCategory(c.id === activeCategory ? null : c.id)}
              >
                {c.icon} {c.name}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ── Latest / filtered articles ──────────────────── */}
      <section className="section-latest">
        <div className="section-header">
          <h2 className="section-title">
            {activeCategory
              ? `${cats?.find(c => c.id === activeCategory)?.name} News`
              : "Latest News"}
          </h2>
        </div>

        {displayLoading ? <Spinner /> : (
          <div className="articles-grid">
            {displayArticles?.map(a => (
              <ArticleCard key={a.id} article={a} onClick={setSelected} />
            ))}
          </div>
        )}
      </section>

      {/* ── Modal ──────────────────────────────────────── */}
      {selected && (
        <ArticleModal article={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
