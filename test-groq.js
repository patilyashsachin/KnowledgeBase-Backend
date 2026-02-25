import Groq from "groq-sdk";
import dotenv from "dotenv";
dotenv.config();

const testGroq = async () => {
    const key = process.env.GROQ_API_KEY;
    if (!key || key === "YOUR_GROQ_API_KEY_HERE") {
        console.error("No valid GROQ_API_KEY found in .env");
        return;
    }

    try {
        console.log("Testing Groq with key:", key.substring(0, 10) + "...");
        const groq = new Groq({ apiKey: key });

        const response = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [{ role: "user", content: "Say 'Groq is ready!'" }],
        });

        console.log("Success! Groq Response:", response.choices[0].message.content.trim());

    } catch (error) {
        console.error("Groq test failed!");
        console.error("Message:", error.message);
        if (error.status) {
            console.error("Status:", error.status);
        }
    }
};

testGroq();
