# 📰 NewsFlow — News Aggregation Platform

A professional React frontend for a news aggregation platform, built for the PS-18 problem statement.

---

## 🚀 Getting Started (Frontend)

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## 📁 Project Structure

```
news-platform/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                  ← React entry point
    ├── App.jsx                   ← Root app + page router
    ├── index.css                 ← All global styles
    │
    ├── context/
    │   └── AppContext.jsx        ← Global state (saved articles, read history)
    │
    ├── hooks/
    │   └── useData.js            ← All data-fetching hooks (swap mock → real API)
    │
    ├── data/
    │   └── mockData.js           ← Mock articles/categories/sources + api object
    │
    ├── components/
    │   ├── Navbar.jsx            ← Top navigation bar
    │   ├── ArticleCard.jsx       ← Reusable article card
    │   └── ArticleModal.jsx      ← Full article reader modal
    │
    └── pages/
        ├── HomePage.jsx          ← Featured + latest + category filter
        ├── ExplorePage.jsx       ← Semantic/vector search page
        ├── SourcesPage.jsx       ← Browse by news source
        ├── SavedPage.jsx         ← Bookmarked articles
        └── SearchPage.jsx        ← Keyword search results
```

---

## 🔌 Connecting Your Backend

All API calls are in **`src/data/mockData.js`** inside the `api` object.
Replace each function body with a real `fetch()` call to your backend.

### Base URL
Set this at the top of `mockData.js`:
```js
const BASE_URL = "http://localhost:5000/api"; // your Express server
```

---

## 📡 Backend API Contract

These are the endpoints the frontend expects:

---

### 1. `GET /api/articles`
Returns a paginated list of articles.

**Query params:**
| Param    | Type   | Description                        |
|----------|--------|------------------------------------|
| category | number | Filter by category ID              |
| source   | number | Filter by source ID                |
| search   | string | Keyword search in title/tags       |
| page     | number | Page number (default: 1)           |
| limit    | number | Articles per page (default: 10)    |

**Response:**
```json
{
  "articles": [ { ...articleObject } ],
  "total": 42,
  "page": 1
}
```

---

### 2. `GET /api/articles/:id`
Returns a single article by ID.

**Response:** `{ ...articleObject }` or `null`

---

### 3. `GET /api/articles/featured`
Returns featured articles (is_featured = true).

**Response:** `[ { ...articleObject } ]`

---

### 4. `GET /api/categories`
Returns all categories.

**Response:**
```json
[
  { "id": 1, "name": "Technology", "slug": "technology", "color": "#6366f1", "icon": "💻" }
]
```

---

### 5. `GET /api/sources`
Returns all news sources.

**Response:**
```json
[
  { "id": 1, "name": "Reuters", "slug": "reuters", "logo": "R", "reliability": 95 }
]
```

---

### 6. `POST /api/search/semantic`  ← MongoDB Vector Search
Semantic/AI-powered article search using embeddings.

**Request body:**
```json
{ "query": "Latest technology trends" }
```

**Response:** `[ { ...articleObject } ]`

**Backend implementation (MongoDB Atlas Vector Search):**
```js
// In your Express route:
const { query } = req.body;

// 1. Generate embedding for the query using OpenAI or similar
const queryEmbedding = await generateEmbedding(query);

// 2. Run MongoDB Atlas Vector Search
const results = await db.collection("article_embeddings").aggregate([
  {
    $vectorSearch: {
      index: "article_vector_index",
      path: "embedding",
      queryVector: queryEmbedding,
      numCandidates: 50,
      limit: 10
    }
  }
]).toArray();

// 3. Fetch full articles by ID and return
```

---

### 7. `POST /api/reading-activity`
Tracks when a user reads an article (for reading history / recommendations).

**Request body:**
```json
{ "article_id": 5, "timestamp": "2026-05-26T10:00:00Z" }
```

**Response:** `{ "success": true }`

---

## 🗄️ SQL Tables (MySQL / PostgreSQL)

```sql
-- articles table
CREATE TABLE articles (
  id           INT PRIMARY KEY AUTO_INCREMENT,
  title        VARCHAR(500) NOT NULL,
  summary      TEXT,
  category_id  INT,
  source_id    INT,
  author       VARCHAR(200),
  published_at DATETIME,
  read_time    INT,
  image_url    VARCHAR(500),
  tags         JSON,
  views        INT DEFAULT 0,
  is_featured  BOOLEAN DEFAULT FALSE
);

-- sources table
CREATE TABLE sources (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  name        VARCHAR(100) NOT NULL,
  slug        VARCHAR(100),
  logo        VARCHAR(10),
  reliability INT
);

-- categories table
CREATE TABLE categories (
  id    INT PRIMARY KEY AUTO_INCREMENT,
  name  VARCHAR(100),
  slug  VARCHAR(100),
  color VARCHAR(20),
  icon  VARCHAR(10)
);
```

---

## 🍃 MongoDB Collections

```js
// article_content — full article text
{
  article_id: 1,                // matches SQL articles.id
  content: "Full article text..."
}

// article_embeddings — for vector search
{
  article_id: 1,
  embedding: [0.023, -0.114, ...]  // 1536-dim OpenAI embedding
}

// reading_activity — user tracking
{
  article_id: 1,
  timestamp: ISODate("2026-05-26T10:00:00Z"),
  session_id: "abc123"
}
```

---

## 🛠️ Recommended Backend Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Server      | Node.js + Express                   |
| SQL DB      | MySQL or PostgreSQL                 |
| NoSQL DB    | MongoDB Atlas                       |
| Vector Search | MongoDB Atlas Vector Search       |
| Embeddings  | OpenAI `text-embedding-3-small`     |
| ORM         | Sequelize (SQL) / Mongoose (Mongo)  |

---

## 🎨 Features Built

- ✅ Home page with featured articles hero grid
- ✅ Category filter bar (Technology, Business, Science, etc.)
- ✅ Full article reader modal
- ✅ Bookmark / save articles (persisted in React state)
- ✅ Read tracking (articles marked as read)
- ✅ Explore page with semantic search
- ✅ Pre-built suggested queries for vector search
- ✅ Browse by news source with reliability scores
- ✅ Saved articles page
- ✅ Keyword search page
- ✅ Mobile-responsive design
- ✅ Professional dark editorial theme

---

## 📝 Notes

- All mock data lives in `src/data/mockData.js` — easy to swap out
- Each `api.*` function has a `TODO` comment showing what to replace it with
- The `useData.js` hooks are already wired — just update the `api` functions
