import pool from "../config/db.js";
import asyncHandler from "../utils/asyncHandler.js";
import { validationResult, body } from "express-validator";

export const validateArticle = [
    body("title").notEmpty().withMessage("Title is required"),
    body("content").notEmpty().withMessage("Content is required"),
    body("category").notEmpty().withMessage("Category is required"),
];

export const createArticle = asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { title, content, category, summary } = req.body;

    const [result] = await pool.query(
        "INSERT INTO articles (title, content, category, summary, author_id) VALUES (?, ?, ?, ?, ?)",
        [title, content, category, summary, req.user.id]
    );

    res.status(201).json({ message: "Article created", id: result.insertId });
});

export const getArticles = asyncHandler(async (req, res) => {
    const { search = "", category } = req.query;

    let query = `
    SELECT a.*, u.username 
    FROM articles a
    JOIN users u ON a.author_id = u.id
    WHERE (a.title LIKE ? OR a.content LIKE ?)
  `;

    let values = [`%${search}%`, `%${search}%`];

    if (category) {
        query += " AND a.category = ?";
        values.push(category);
    }

    const [articles] = await pool.query(query, values);
    res.json(articles);
});

export const getSingleArticle = asyncHandler(async (req, res) => {
    const [article] = await pool.query(
        "SELECT a.*, u.username FROM articles a JOIN users u ON a.author_id = u.id WHERE a.id = ?",
        [req.params.id]
    );

    if (article.length === 0) {
        res.status(404);
        throw new Error("Article not found");
    }

    res.json(article[0]);
});

export const updateArticle = asyncHandler(async (req, res) => {
    const { title, content, category, summary } = req.body;

    const [article] = await pool.query(
        "SELECT * FROM articles WHERE id = ?",
        [req.params.id]
    );

    if (article.length === 0) {
        res.status(404);
        throw new Error("Article not found");
    }

    if (article[0].author_id !== req.user.id) {
        res.status(403);
        throw new Error("Not authorized to update this article");
    }

    await pool.query(
        "UPDATE articles SET title=?, content=?, category=?, summary=? WHERE id=?",
        [title, content, category, summary, req.params.id]
    );

    res.json({ message: "Article updated" });
});

export const deleteArticle = asyncHandler(async (req, res) => {
    const [article] = await pool.query(
        "SELECT * FROM articles WHERE id = ?",
        [req.params.id]
    );

    if (article.length === 0) {
        res.status(404);
        throw new Error("Article not found");
    }

    if (article[0].author_id !== req.user.id) {
        res.status(403);
        throw new Error("Not authorized to delete this article");
    }

    await pool.query("DELETE FROM articles WHERE id = ?", [
        req.params.id,
    ]);

    res.json({ message: "Article deleted" });
});