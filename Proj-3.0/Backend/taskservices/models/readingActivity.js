import mongoose from "mongoose";

const readingActivitySchema = new mongoose.Schema({
  article_id: { type: String, required: true },
  user_id: { type: Number, default: 0 },
  session_id: String,
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model("reading_activities", readingActivitySchema);
