import { useState } from "react";
import { useSources, useArticles } from "../hooks/useData";
import ArticleCard from "../components/ArticleCard";
import ArticleModal from "../components/ArticleModal";

function Spinner() {
  return <div className="spinner"><div className="spin-ring" /></div>;
}

function SourcePanel({ source, onSelect, isActive }) {
  return (
    <button
      className={`source-panel ${isActive ? "active" : ""}`}
      onClick={() => onSelect(source)}
    >
      <div className="source-logo">{source.logo}</div>
      <div className="source-info">
        <span className="source-name">{source.name}</span>
        <div className="source-reliability">
          <span className="reliability-label">Reliability</span>
          <div className="reliability-bar">
            <div
              className="reliability-fill"
              style={{ width: `${source.reliability}%` }}
            />
          </div>
          <span className="reliability-num">{source.reliability}%</span>
        </div>
      </div>
    </button>
  );
}

export default function SourcesPage() {
  const { data: sources, loading: sl } = useSources();
  const [activeSource, setActiveSource] = useState(null);
  const { data: articles, loading: al } = useArticles({
    source: activeSource?.id,
    limit: 6,
  });
  const [selected, setSelected] = useState(null);

  const handleSelect = (source) => {
    setActiveSource(prev => prev?.id === source.id ? null : source);
  };

  return (
    <div className="page sources-page">
      <section className="section-header-block">
        <h1 className="page-title">News Sources</h1>
        <p className="page-subtitle">Browse articles by trusted news publishers</p>
      </section>

      {sl ? <Spinner /> : (
        <div className="sources-layout">
          {/* Source list */}
          <aside className="sources-sidebar">
            <h3 className="sidebar-title">Publishers</h3>
            {sources?.map(s => (
              <SourcePanel
                key={s.id}
                source={s}
                onSelect={handleSelect}
                isActive={activeSource?.id === s.id}
              />
            ))}
          </aside>

          {/* Articles panel */}
          <main className="sources-main">
            {activeSource ? (
              <>
                <div className="section-header">
                  <h2 className="section-title">From {activeSource.name}</h2>
                  <span className="result-count">
                    {articles?.articles?.length ?? 0} articles
                  </span>
                </div>

                {al ? <Spinner /> : (
                  articles?.articles?.length ? (
                    <div className="articles-grid">
                      {articles.articles.map(a => (
                        <ArticleCard key={a.id} article={a} onClick={setSelected} />
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <span className="empty-icon">📰</span>
                      <h3>No articles yet</h3>
                    </div>
                  )
                )}
              </>
            ) : (
              <div className="explore-empty">
                <span style={{ fontSize: 64 }}>📰</span>
                <h3>Select a source</h3>
                <p>Click on a publisher to browse their articles.</p>
              </div>
            )}
          </main>
        </div>
      )}

      {selected && (
        <ArticleModal article={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
