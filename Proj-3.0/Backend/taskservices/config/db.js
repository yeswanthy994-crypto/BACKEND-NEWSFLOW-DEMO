import mongoose from "mongoose";
import { seedArticlesIfNeeded } from "../services/seedService.js";

export async function connectDB() {
  try {
    mongoose.set("bufferCommands", false);
    await mongoose.connect(process.env.DBURL || "mongodb://127.0.0.1:27017/newsflow", {
      serverSelectionTimeoutMS: 10000
    });
    console.log("MongoDB connected");
    await seedArticlesIfNeeded();
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }
}
