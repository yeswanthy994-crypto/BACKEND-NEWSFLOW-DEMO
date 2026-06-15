// ============================================================
// MOCK DATA — Replace these with real API calls to your backend
// ============================================================

export const CATEGORIES = [
  { id: 1, name: "Technology", slug: "technology", color: "#6366f1", icon: "💻" },
  { id: 2, name: "Business",   slug: "business",   color: "#f59e0b", icon: "📈" },
  { id: 3, name: "Science",    slug: "science",    color: "#10b981", icon: "🔬" },
  { id: 4, name: "Politics",   slug: "politics",   color: "#ef4444", icon: "🏛️" },
  { id: 5, name: "Health",     slug: "health",     color: "#8b5cf6", icon: "🩺" },
  { id: 6, name: "Sports",     slug: "sports",     color: "#f97316", icon: "⚽" },
  { id: 7, name: "World",      slug: "world",      color: "#06b6d4", icon: "🌍" },
  { id: 8, name: "Culture",    slug: "culture",    color: "#ec4899", icon: "🎨" },
];

export const SOURCES = [
  { id: 1, name: "Reuters",       slug: "reuters",       logo: "R",  reliability: 95 },
  { id: 2, name: "BBC News",      slug: "bbc",           logo: "B",  reliability: 93 },
  { id: 3, name: "TechCrunch",    slug: "techcrunch",    logo: "TC", reliability: 88 },
  { id: 4, name: "The Guardian",  slug: "guardian",      logo: "G",  reliability: 91 },
  { id: 5, name: "Bloomberg",     slug: "bloomberg",     logo: "BL", reliability: 94 },
  { id: 6, name: "Wired",        slug: "wired",         logo: "W",  reliability: 87 },
];

export const ARTICLES = [
  {
    id: 1,
    title: "OpenAI Releases GPT-5 with Unprecedented Reasoning Capabilities",
    summary: "The latest model from OpenAI shows a massive leap in multi-step logical reasoning, outperforming human experts on several benchmark tests.",
    content: `OpenAI has officially released GPT-5, its most powerful language model to date. The new model demonstrates unprecedented capabilities in multi-step logical reasoning, mathematical problem solving, and code generation.\n\nIn benchmark tests, GPT-5 outperformed human experts in several domains including advanced mathematics, legal analysis, and scientific reasoning. The model also shows improved reliability with fewer hallucinations compared to its predecessors.\n\nThe release marks a significant milestone in AI development, with industry analysts calling it a "paradigm shift" in artificial intelligence capabilities. The model is available via API to developers and integrated into ChatGPT for subscribers.`,
    category_id: 1,
    source_id: 3,
    author: "Sarah Chen",
    published_at: "2026-05-25T08:30:00Z",
    read_time: 4,
    image_url: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    tags: ["AI", "OpenAI", "GPT-5", "Machine Learning"],
    views: 84200,
    is_featured: true,
  },
  {
    id: 2,
    title: "Global Markets Rally as Inflation Data Shows Easing Trend",
    summary: "Stock markets worldwide surged after new data confirmed inflation is cooling faster than expected, raising hopes for interest rate cuts.",
    content: `Global financial markets experienced significant gains on Friday as new economic data showed inflation cooling at a faster-than-expected pace across major economies.\n\nThe S&P 500 rose 2.3%, while European indices gained between 1.8% and 2.5%. Asian markets also closed higher, with Japan's Nikkei index climbing 1.9%.\n\nThe positive sentiment was driven by U.S. Consumer Price Index data showing a monthly increase of just 0.1%, well below analysts' expectations of 0.3%. Core inflation, excluding food and energy, also came in lower than projected.\n\nFederal Reserve officials have indicated that sustained easing of inflation could prompt earlier interest rate cuts than previously anticipated.`,
    category_id: 2,
    source_id: 5,
    author: "Michael Torres",
    published_at: "2026-05-25T06:15:00Z",
    read_time: 3,
    image_url: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    tags: ["Markets", "Inflation", "Economy", "Federal Reserve"],
    views: 52100,
    is_featured: true,
  },
  {
    id: 3,
    title: "Scientists Discover New Species of Deep-Sea Bioluminescent Fish",
    summary: "Marine biologists off the coast of New Zealand have catalogued a remarkable new species that produces a previously unseen pattern of light.",
    content: `A team of marine biologists from the University of Auckland has discovered a remarkable new species of deep-sea fish capable of producing a previously unseen pattern of bioluminescence.\n\nThe fish, tentatively named Photostomias aucklandii, was found at depths of 2,000 to 3,000 meters in waters off the coast of New Zealand. What makes the discovery extraordinary is the creature's ability to produce blue-green light in complex pulsing patterns that researchers believe may serve as a sophisticated communication system.\n\nThe discovery adds to growing evidence that deep-sea creatures have developed far more complex communication systems than previously thought, challenging our understanding of intelligence and social behavior in extreme environments.`,
    category_id: 3,
    source_id: 4,
    author: "Dr. Emma Wilson",
    published_at: "2026-05-24T14:20:00Z",
    read_time: 5,
    image_url: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=800&q=80",
    tags: ["Marine Biology", "Discovery", "Deep Sea", "Bioluminescence"],
    views: 38700,
    is_featured: false,
  },
  {
    id: 4,
    title: "EU Passes Landmark Digital Sovereignty Act",
    summary: "The European Parliament has approved sweeping legislation that requires tech giants to store European user data exclusively within EU borders.",
    content: `The European Parliament voted overwhelmingly in favour of the Digital Sovereignty Act, landmark legislation that will require technology companies to store data from European users exclusively within European Union borders.\n\nThe act, which passed with 487 votes in favour and 63 against, represents the most significant expansion of European digital regulation since the General Data Protection Regulation (GDPR) came into force in 2018.\n\nMajor technology companies including Meta, Google, Apple, and Microsoft will have 18 months to comply with the new requirements. Non-compliance could result in fines of up to 6% of global annual turnover.\n\nIndustry groups have expressed concern about the costs of compliance, while privacy advocates have broadly welcomed the legislation as a necessary step toward protecting European citizens' digital rights.`,
    category_id: 4,
    source_id: 2,
    author: "Anna Kowalski",
    published_at: "2026-05-24T10:45:00Z",
    read_time: 4,
    image_url: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&q=80",
    tags: ["EU", "Digital Policy", "Data Privacy", "Regulation"],
    views: 29400,
    is_featured: false,
  },
  {
    id: 5,
    title: "Breakthrough mRNA Vaccine Shows 94% Efficacy Against Pancreatic Cancer",
    summary: "Phase 3 trials of a personalized mRNA cancer vaccine show extraordinary results, potentially transforming treatment for one of the deadliest cancers.",
    content: `Results from a large-scale Phase 3 clinical trial have demonstrated that a personalized mRNA vaccine developed by BioNTech shows 94% efficacy in preventing recurrence of pancreatic cancer following surgery.\n\nPancreatic cancer has one of the lowest survival rates of any cancer type, with only about 12% of patients surviving five years after diagnosis. The new vaccine, which is tailored to each patient's individual tumor mutations, represents a potential revolution in cancer treatment.\n\nThe vaccine works by training the immune system to recognize and attack cancer cells based on their unique protein signatures. Each patient's vaccine is manufactured within weeks of tumor sequencing.\n\nBioNTech plans to file for regulatory approval in both the United States and European Union by the end of the year.`,
    category_id: 5,
    source_id: 1,
    author: "Dr. James Park",
    published_at: "2026-05-23T16:00:00Z",
    read_time: 6,
    image_url: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=800&q=80",
    tags: ["mRNA", "Cancer", "Vaccine", "BioNTech", "Medical Research"],
    views: 91500,
    is_featured: true,
  },
  {
    id: 6,
    title: "Champions League Final: Real Madrid vs Manchester City Preview",
    summary: "The two European giants face off in Istanbul for the ultimate club prize. Here's everything you need to know before the biggest game of the season.",
    content: `The stage is set for what promises to be a classic Champions League final as Real Madrid and Manchester City prepare to meet in Istanbul's Atatürk Olympic Stadium.\n\nReal Madrid, seeking their 16th European title, enter the final as slight favourites following a dominant run through the knockout rounds. Kylian Mbappé has been in sensational form, scoring 9 goals in the competition this season.\n\nManchester City, chasing their second Champions League title under Pep Guardiola, will rely on the creativity of Erling Haaland and the midfield maestro Rodri.\n\nThe match kicks off at 21:00 CET on Saturday, with millions expected to watch worldwide. Both clubs have vast travelling support in Istanbul, and the atmosphere promises to be electric.`,
    category_id: 6,
    source_id: 2,
    author: "Carlos Mendez",
    published_at: "2026-05-23T12:00:00Z",
    read_time: 3,
    image_url: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80",
    tags: ["Champions League", "Football", "Real Madrid", "Manchester City"],
    views: 114000,
    is_featured: false,
  },
  {
    id: 7,
    title: "India's Space Agency Successfully Tests Reusable Rocket Engine",
    summary: "ISRO's new Vikas-X engine completed 20 successful ignition cycles in ground tests, paving the way for next-generation launch vehicles.",
    content: `The Indian Space Research Organisation (ISRO) has announced the successful completion of extensive ground tests for its new Vikas-X reusable rocket engine, a significant step toward India joining the exclusive club of nations with fully reusable launch vehicles.\n\nThe Vikas-X engine completed 20 consecutive ignition cycles during testing at the Propulsion Complex in Mahendragiri, Tamil Nadu, demonstrating the reliability and durability required for reusable applications.\n\nISRO Chairman V. Narayanan described the tests as "a watershed moment in Indian space history," adding that the engine will form the core of India's next-generation launch vehicle expected to make its maiden flight in 2028.\n\nThe development positions India as a growing player in the commercial satellite launch market, which is projected to be worth over $30 billion annually by 2030.`,
    category_id: 7,
    source_id: 1,
    author: "Priya Sharma",
    published_at: "2026-05-22T09:30:00Z",
    read_time: 4,
    image_url: "https://images.unsplash.com/photo-1457364983440-42fc38e2861d?w=800&q=80",
    tags: ["ISRO", "Space", "India", "Rockets", "Technology"],
    views: 47800,
    is_featured: false,
  },
  {
    id: 8,
    title: "Cannes 2026: Indian Director Wins Palme d'Or for Debut Feature",
    summary: "Arjun Mehta's debut film 'The Weight of Silence' stunned critics and audiences alike, becoming only the second Indian film to win cinema's highest honour.",
    content: `In a historic moment for Indian cinema, debut director Arjun Mehta was awarded the Palme d'Or at the 79th Cannes Film Festival for his film 'The Weight of Silence', a spare and devastating portrait of rural displacement in contemporary India.\n\nThe jury, presided over by French actress Isabelle Huppert, described the film as "a masterpiece of quiet devastation — a film that speaks louder in its silences than most films do with all their noise."\n\nMehta, 31, shot the film over three years in remote villages of Jharkhand with a non-professional cast and a budget of just $400,000. The film has since received a worldwide distribution deal from A24 and Netflix.\n\n"This award belongs to every person whose story goes untold," Mehta said in an emotional acceptance speech.`,
    category_id: 8,
    source_id: 4,
    author: "Isabelle Roux",
    published_at: "2026-05-24T20:00:00Z",
    read_time: 4,
    image_url: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80",
    tags: ["Cannes", "Cinema", "India", "Film", "Awards"],
    views: 63200,
    is_featured: false,
  },
];

// ============================================================
// API SERVICE — Swap these functions for real fetch() calls
// ============================================================

const delay = (ms) => new Promise(res => setTimeout(res, ms));

export const api = {
  // GET /api/articles
  getArticles: async ({ category, source, search, page = 1, limit = 10 } = {}) => {
    await delay(400);
    let results = [...ARTICLES];
    if (category)  results = results.filter(a => a.category_id === Number(category));
    if (source)    results = results.filter(a => a.source_id   === Number(source));
    if (search) {
      const q = search.toLowerCase();
      results = results.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    return {
      articles: results.slice((page - 1) * limit, page * limit),
      total: results.length,
      page,
    };
  },

  // GET /api/articles/:id
  getArticle: async (id) => {
    await delay(300);
    return ARTICLES.find(a => a.id === Number(id)) || null;
  },

  // GET /api/articles/featured
  getFeatured: async () => {
    await delay(300);
    return ARTICLES.filter(a => a.is_featured);
  },

  // GET /api/categories
  getCategories: async () => {
    await delay(200);
    return CATEGORIES;
  },

  // GET /api/sources
  getSources: async () => {
    await delay(200);
    return SOURCES;
  },

  // POST /api/search/semantic  — Vector / semantic search via MongoDB
  semanticSearch: async (query) => {
    await delay(600);
    // TODO: replace with POST /api/search/semantic { query }
    // which calls MongoDB Atlas Vector Search with article_embeddings
    const q = query.toLowerCase();
    return ARTICLES.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.tags.some(t => t.toLowerCase().includes(q))
    );
  },

  // POST /api/reading-activity
  trackRead: async (articleId) => {
    // TODO: POST /api/reading-activity { article_id: articleId, timestamp: new Date() }
    console.log(`[API] Track read: article ${articleId}`);
  },
};
