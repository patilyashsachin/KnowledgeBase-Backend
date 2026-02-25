import express from "express";
import {
    createArticle,
    getArticles,
    getSingleArticle,
    updateArticle,
    deleteArticle,
    validateArticle,
} from "../controllers/articleController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
    .get(getArticles)
    .post(protect, validateArticle, createArticle);

router.route("/:id")
    .get(getSingleArticle)
    .put(protect, updateArticle)
    .delete(protect, deleteArticle);

export default router;