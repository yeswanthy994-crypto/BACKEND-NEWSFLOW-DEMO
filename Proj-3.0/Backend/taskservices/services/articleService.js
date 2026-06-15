import jwt from "jsonwebtoken";
import Article from "../models/article.js";
import ReadingActivity from "../models/readingActivity.js";

const SECRET = process.env.SECRET_KEY || process.env.SECRETE_KEY || "qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM";

function payloadFromToken(token = "") {
  if (!token) throw new Error("Token is required");
  return jwt.verify(token.replace("Bearer ", ""), SECRET);
}

function requireEditor(token) {
  const payload = payloadFromToken(token);
  if (Number(payload.role || 1) < 2) throw new Error("Editor or Admin role required");
  return payload;
}

function toArticle(item) {
  const doc = item.toObject ? item.toObject() : item;
  return {
    id: doc._id?.toString?.() || doc.id,
    title: doc.title,
    summary: doc.summary,
    content: doc.content,
    category: doc.category,
    category_id: doc.category,
    source: doc.source,
    source_id: doc.source,
    author: doc.author,
    image_url: doc.image_url,
    tags: doc.tags || [],
    read_time: doc.read_time,
    views: doc.views,
    is_featured: doc.is_featured,
    published_at: doc.createdat || doc.createdAt || new Date().toISOString(),
    status: doc.status
  };
}

export async function listArticles(query = {}) {
  const filter = { status: 1 };
  if (query.category) filter.category = new RegExp(query.category, "i");
  if (query.source) filter.source = new RegExp(query.source, "i");
  if (query.search) filter.$text = { $search: query.search };
  const page = Math.max(Number(query.page || 1), 1);
  const limit = Math.min(Math.max(Number(query.limit || 10), 1), 50);
  const [items, total] = await Promise.all([
    Article.find(filter).sort({ createdat: -1 }).skip((page - 1) * limit).limit(limit),
    Article.countDocuments(filter)
  ]);
  return { code: 200, articles: items.map(toArticle), total, page };
}

export async function featuredArticles() {
  const items = await Article.find({ is_featured: true, status: 1 }).sort({ createdat: -1 }).limit(6);
  return { code: 200, articles: items.map(toArticle) };
}

export async function getArticle(id) {
  const item = await Article.findById(id);
  if (!item) throw new Error("Article not found");
  item.views += 1;
  await item.save();
  return { code: 200, article: toArticle(item) };
}

export async function createArticle(data, token) {
  const payload = requireEditor(token);
  const item = await Article.create({ ...data, createdby: Number(payload.crid || payload.id || 0) });
  return { code: 200, message: "Article has been created", article: toArticle(item) };
}

export async function updateArticle(id, data, token) {
  requireEditor(token);
  const item = await Article.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  if (!item) throw new Error("Article not found");
  return { code: 200, message: "Article has been updated", article: toArticle(item) };
}

export async function deleteArticle(id, token) {
  requireEditor(token);
  await Article.findByIdAndDelete(id);
  return { code: 200, message: "Article has been deleted" };
}

export async function semanticSearch(query) {
  const key = query?.trim();
  if (!key) return { code: 200, articles: [] };
  const regex = new RegExp(key, "i");
  const items = await Article.find({ status: 1, $or: [
    { title: regex }, { summary: regex }, { content: regex }, { tags: regex }, { category: regex }
  ]}).limit(20);
  return { code: 200, articles: items.map(toArticle) };
}

export async function trackRead(data, token) {
  let payload = {};
  try { payload = payloadFromToken(token); } catch {}
  await ReadingActivity.create({ ...data, user_id: Number(payload.crid || payload.id || 0) });
  return { code: 200, message: "Reading activity saved" };
}
