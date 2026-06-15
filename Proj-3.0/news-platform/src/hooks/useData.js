import { useState, useEffect, useCallback } from "react";
import { api as mockApi } from "../data/mockData";
import { API_BASE_URL } from "../context/AuthContext";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.code === 500 || data.success === false) {
    throw new Error(data.message || "Backend request failed");
  }
  return data;
}

function useFetch(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const run = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetcher());
    } catch (e) {
      setError(e.message);
      setData(await fetcher(true));
    } finally {
      setLoading(false);
    }
  }, deps);

  useEffect(() => { run(); }, [run]);
  return { data, loading, error, refetch: run };
}

export function useArticles(filters = {}) {
  return useFetch(async (fallback = false) => {
    if (fallback) return mockApi.getArticles(filters);
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") params.set(key, value);
    });
    const data = await request(`/articles?${params.toString()}`);
    return { articles: data.articles || [], total: data.total || 0, page: data.page || 1 };
  }, [filters.category, filters.source, filters.search, filters.page, filters.limit]);
}

export function useArticle(id) {
  return useFetch(async (fallback = false) => {
    if (fallback) return mockApi.getArticle(id);
    const data = await request(`/articles/${id}`);
    return data.article;
  }, [id]);
}

export function useFeatured() {
  return useFetch(async (fallback = false) => {
    if (fallback) return mockApi.getFeatured();
    const data = await request("/articles/featured");
    return data.articles || [];
  }, []);
}

export function useCategories() {
  return useFetch(() => mockApi.getCategories(), []);
}

export function useSources() {
  return useFetch(() => mockApi.getSources(), []);
}

export function useSemanticSearch() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");

  const search = useCallback(async (q) => {
    if (!q.trim()) { setResults([]); setQuery(""); return; }
    setLoading(true);
    setQuery(q);
    try {
      const data = await request("/search/semantic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q }),
      });
      setResults(data.articles || []);
    } catch {
      setResults(await mockApi.semanticSearch(q));
    } finally {
      setLoading(false);
    }
  }, []);

  return { results, loading, query, search };
}

export async function saveArticle(article, token) {
  return request("/articles", {
    method: "POST",
    headers: { "Content-Type": "application/json", Token: token },
    body: JSON.stringify(article),
  });
}

export async function deleteArticle(id, token) {
  return request(`/articles/${id}`, { method: "DELETE", headers: { Token: token } });
}
