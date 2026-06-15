import { useState, useEffect } from "react";
import { useSemanticSearch } from "../hooks/useData";
import ArticleCard from "../components/ArticleCard";
import ArticleModal from "../components/ArticleModal";

function Spinner() {
  return <div className="spinner"><div className="spin-ring" /></div>;
}

export default function SearchPage({ query }) {
  const { results, loading, search } = useSemanticSearch();
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (query) search(query);
  }, [query]); // eslint-disable-line

  return (
    <div className="page search-page">
      <section className="section-header-block">
        <h1 className="page-title">Search Results</h1>
        <p className="page-subtitle">Showing results for <em>"{query}"</em></p>
      </section>

      {loading && <Spinner />}

      {!loading && results.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon">🔍</span>
          <h3>No results found</h3>
          <p>Try different keywords.</p>
        </div>
      )}

      {!loading && results.length > 0 && (
        <>
          <div className="section-header">
            <h2 className="section-title">Found {results.length} articles</h2>
          </div>
          <div className="articles-grid">
            {results.map(a => (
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
