import express from "express";
import dotenv from "dotenv";
import articleRouter from "./controllers/articleController.js";
import { connectDB } from "./config/db.js";

dotenv.config();
const app = express();
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Token, Authorization");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});
app.use(express.json());
connectDB();

app.use("/articles", articleRouter);
app.use("/search", articleRouter);
app.use("/reading-activity", articleRouter);

app.get("/", (req, res) => res.json({ code: 200, message: "NewsFlow Node service running" }));

const PORT = process.env.PORT || 8002;
app.listen(PORT, () => console.log(`Node service running on http://localhost:${PORT}`));


