import express from "express";
import { signup, login, validateSignup, validateLogin } from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", validateSignup, signup);
router.post("/login", validateLogin, login);

export default router;