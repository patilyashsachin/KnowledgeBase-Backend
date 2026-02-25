import Groq from "groq-sdk";
import asyncHandler from "../utils/asyncHandler.js";

const getGroqClient = () => {
    const key = process.env.GROQ_API_KEY;
    if (!key || key === "YOUR_GROQ_API_KEY_HERE") {
        throw new Error("Groq API key is not configured correctly in .env");
    }
    return new Groq({ apiKey: key });
};

export const improveContent = asyncHandler(async (req, res) => {
    const { content } = req.body;

    if (!content) {
        res.status(400);
        throw new Error("Content is required");
    }

    try {
        const groq = getGroqClient();
        const response = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                { role: "system", content: "You are a professional editor. Improve the following text for clarity, grammar, and professional tone." },
                { role: "user", content: content }
            ],
        });

        const improved = response.choices[0].message.content.trim();
        res.json({ improvedContent: improved });
    } catch (error) {
        console.error("Groq Improve Error:", error.message);
        if (error.status === 429) {
            res.status(429);
            throw new Error("Groq Rate limit exceeded. Please check your plan or try again later.");
        }
        res.status(500);
        throw new Error(`AI Service Error: ${error.message}`);
    }
});

export const generateSummary = asyncHandler(async (req, res) => {
    const { content } = req.body;

    if (!content) {
        res.status(400);
        throw new Error("Content is required");
    }

    try {
        const groq = getGroqClient();
        const response = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                { role: "system", content: "Summarize the following text in a concise manner (around 150 characters)." },
                { role: "user", content: content }
            ],
            max_tokens: 60,
        });

        const summary = response.choices[0].message.content.trim();
        res.json({ summary });
    } catch (error) {
        console.error("Groq Summary Error:", error.message);
        if (error.status === 429) {
            res.status(429);
            throw new Error("Groq Rate limit exceeded. Please check your plan or try again later.");
        }
        res.status(500);
        throw new Error(`AI Service Error: ${error.message}`);
    }
});
