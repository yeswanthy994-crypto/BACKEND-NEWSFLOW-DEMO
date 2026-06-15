import express from "express";
import * as articleService from "../services/articleService.js";

const router = express.Router();
const token = (req) => req.headers.token || req.headers.authorization || "";
const send = (res, promise) => promise.then(data => res.json(data)).catch(error => res.status(500).json({ code: 500, message: error.message }));

router.get("/", (req, res) => send(res, articleService.listArticles(req.query)));
router.get("/featured", (req, res) => send(res, articleService.featuredArticles()));
router.get("/:id", (req, res) => send(res, articleService.getArticle(req.params.id)));
router.post("/", (req, res) => send(res, articleService.createArticle(req.body, token(req))));
router.put("/:id", (req, res) => send(res, articleService.updateArticle(req.params.id, req.body, token(req))));
router.delete("/:id", (req, res) => send(res, articleService.deleteArticle(req.params.id, token(req))));
router.post("/semantic", (req, res) => send(res, articleService.semanticSearch(req.body.query)));
router.post("/track-read", (req, res) => send(res, articleService.trackRead(req.body, token(req))));

export default router;
