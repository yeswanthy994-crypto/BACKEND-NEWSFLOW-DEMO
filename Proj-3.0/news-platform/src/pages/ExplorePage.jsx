import { useState } from "react";
import { useSemanticSearch } from "../hooks/useData";
import ArticleCard from "../components/ArticleCard";
import ArticleModal from "../components/ArticleModal";

const SUGGESTED_QUERIES = [
  "Latest technology trends",
  "Global economic updates",
  "Space exploration breakthroughs",
  "Climate change solutions",
  "AI advancements 2026",
  "Global health discoveries",
];

function Spinner() {
  return <div className="spinner"><div className="spin-ring" /></div>;
}

export default function ExplorePage() {
  const { results, loading, query, search } = useSemanticSearch();
  const [inputVal, setInputVal] = useState("");
  const [selected, setSelected] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputVal.trim()) search(inputVal.trim());
  };

  const handleSuggest = (q) => {
    setInputVal(q);
    search(q);
  };

  return (
    <div className="page explore-page">

      {/* ── Semantic search hero ───────────────────────── */}
      <section className="explore-hero">
        <div className="explore-hero-inner">
          <h1 className="explore-title">Discover News</h1>
          <p className="explore-subtitle">
            Search using natural language — powered by vector semantic search
            <span className="explore-badge">MongoDB Atlas</span>
          </p>

          <form className="explore-search-form" onSubmit={handleSearch}>
            <input
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              placeholder='Try "Latest technology trends"…'
              className="explore-search-input"
            />
            <button type="submit" className="explore-search-btn">
              Search
            </button>
          </form>

          {/* Suggested queries */}
          <div className="explore-suggestions">
            <span className="suggestions-label">Try:</span>
            {SUGGESTED_QUERIES.map(q => (
              <button
                key={q}
                className="suggestion-chip"
                onClick={() => handleSuggest(q)}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Results ────────────────────────────────────── */}
      <section className="explore-results">
        {loading && <Spinner />}

        {!loading && query && results.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon">🔍</span>
            <h3>No results for "{query}"</h3>
            <p>Try different keywords or one of the suggestions above.</p>
          </div>
        )}

        {!loading && results.length > 0 && (
          <>
            <div className="section-header">
              <h2 className="section-title">
                Results for <em>"{query}"</em>
              </h2>
              <span className="result-count">{results.length} articles</span>
            </div>
            <div className="articles-grid">
              {results.map(a => (
                <ArticleCard key={a.id} article={a} onClick={setSelected} />
              ))}
            </div>
          </>
        )}

        {!loading && !query && (
          <div className="explore-empty">
            <span style={{ fontSize: 64 }}>🌐</span>
            <h3>Start exploring</h3>
            <p>Use natural language to discover news stories that match your interests.</p>
          </div>
        )}
      </section>

      {selected && (
        <ArticleModal article={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
