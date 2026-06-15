import Article from "../models/article.js";

const seedArticles = [
  {
    title: "AI Tools Reshape Newsroom Research",
    summary: "Editors are using retrieval and summarization tools to speed up fact gathering while keeping human review in the loop.",
    content: "Newsrooms are adopting AI-assisted workflows for research, tagging, and search. Editors still approve every article before publication.",
    category: "Technology",
    source: "NewsFlow",
    author: "NewsFlow Desk",
    tags: ["AI", "Newsroom", "Technology"],
    read_time: 4,
    views: 1200,
    is_featured: true
  },
  {
    title: "Markets Watch Policy Signals Ahead of Budget Season",
    summary: "Business analysts expect policy decisions to influence investor confidence and sector-level planning.",
    content: "Financial teams are watching inflation, spending, and regulatory signals as they prepare their next quarter strategy.",
    category: "Business",
    source: "Daily Ledger",
    author: "Meera Rao",
    tags: ["Markets", "Policy", "Business"],
    read_time: 3,
    views: 860,
    is_featured: true
  },
  {
    title: "Health Researchers Improve Early Screening Models",
    summary: "New data models are helping clinicians prioritize high-risk cases earlier in the care cycle.",
    content: "Hospitals are combining structured data with clinician review to improve early screening and reduce delays.",
    category: "Health",
    source: "Science Brief",
    author: "Arjun Mehta",
    tags: ["Health", "Research", "Data"],
    read_time: 5,
    views: 640,
    is_featured: false
  }
];

export async function seedArticlesIfNeeded() {
  const count = await Article.countDocuments();
  if (count === 0) {
    await Article.insertMany(seedArticles);
    console.log("Seeded sample NewsFlow articles");
  }
}
