import express from "express";
import {
    improveContent,
    generateSummary,
} from "../controllers/aiController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/improve", protect, improveContent);
router.post("/summary", protect, generateSummary);

export default router;