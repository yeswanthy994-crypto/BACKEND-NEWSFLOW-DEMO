import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { saveArticle, useArticles } from "../hooks/useData";

const blankArticle = {
  title: "",
  summary: "",
  content: "",
  category: "Technology",
  source: "NewsFlow",
  author: "NewsFlow Desk",
  image_url: "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=900&q=80",
  tags: [],
  read_time: 3,
  views: 0,
  is_featured: false,
  status: 1,
};

export default function EditorPage() {
  const { token } = useAuth();
  const { data, refetch } = useArticles({ page: 1, limit: 12 });
  const [form, setForm] = useState(blankArticle);
  const [tagText, setTagText] = useState("");
  const [message, setMessage] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await saveArticle({ ...form, tags: tagText.split(",").map((tag) => tag.trim()).filter(Boolean) }, token);
      setForm(blankArticle);
      setTagText("");
      setMessage("Article created in Node.js MongoDB service");
      refetch();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="page editor-page">
      <section className="section-header-block">
        <p className="eyebrow">Editor and Admin</p>
        <h1 className="page-title">Editorial Desk</h1>
        <p className="page-subtitle">Create articles through FastAPI into the Node.js MongoDB backend.</p>
      </section>

      <form className="article-form" onSubmit={submit}>
        <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Headline" required />
        <input value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} placeholder="Summary" required />
        <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} placeholder="Article content" required />
        <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Category" required />
        <input value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} placeholder="Source" required />
        <input value={tagText} onChange={(e) => setTagText(e.target.value)} placeholder="Tags, comma separated" />
        <label className="inline-check"><input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} /> Featured story</label>
        <button className="auth-submit-btn" type="submit">Publish Article</button>
      </form>

      {message && <p className="manager-message">{message}</p>}

      <div className="section-header">
        <h2 className="section-title">Current Articles</h2>
        <span className="result-count">{data?.articles?.length || 0} loaded</span>
      </div>
      <div className="manager-table">
        {(data?.articles || []).map((article) => (
          <div className="manager-row" key={article.id}>
            <div><strong>{article.title}</strong><span>{article.source} / {article.category}</span></div>
            <span>{article.is_featured ? "Featured" : "Standard"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
