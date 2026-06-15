import mongoose from "mongoose";

const articleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  summary: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, required: true },
  source: { type: String, required: true },
  author: { type: String, default: "NewsFlow Desk" },
  image_url: { type: String, default: "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=900&q=80" },
  tags: { type: [String], default: [] },
  read_time: { type: Number, default: 3 },
  views: { type: Number, default: 0 },
  is_featured: { type: Boolean, default: false },
  createdby: { type: Number, default: 0 },
  status: { type: Number, default: 1 }
}, { timestamps: { createdAt: "createdat", updatedAt: "updatedat" } });

articleSchema.index({ title: "text", summary: "text", content: "text", tags: "text", category: "text" });
export default mongoose.model("articles", articleSchema);
