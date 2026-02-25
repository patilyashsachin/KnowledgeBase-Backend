import jwt from "jsonwebtoken";
import pool from "../config/db.js";

export const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization?.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        return res.status(401).json({ message: "Not authorized" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const [users] = await pool.query(
            "SELECT id, username, email FROM users WHERE id = ?",
            [decoded.id]
        );

        req.user = users[0];
        next();
    } catch (error) {
        res.status(401).json({ message: "Token failed" });
    }
};