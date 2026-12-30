
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors({
  origin: [
    "https://anavasile144-sketch.github.io"
  ]
}));

app.use(express.json({ limit: "20kb" }));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.send("ACE NEXUS AI SERVER ONLINE");
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Please enter a message."
      });
    }

    if (message.length > 4000) {
      return res.status(400).json({
        error: "Message is too long."
      });
    }

    const safeHistory = Array.isArray(history)
      ? history.slice(-10).filter(item =>
          item &&
          ["user", "assistant"].includes(item.role) &&
          typeof item.content === "string"
        )
      : [];

    const response = await openai.responses.create({
      model: "gpt-6.3-astra",
      instructions:
        "You are AceAI, the official AI assistant of ACE NEXUS. " +
        "You are friendly, intelligent, helpful and excellent at coding. " +
        "Your owner is Ace. Help with general questions, programming, " +
        "ideas and technology. Be honest and never claim to perform " +
        "actions you have not performed.",
      input: [
        ...safeHistory,
        { role: "user", content: message }
      ]
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("AceAI error:", error.message);

    res.status(500).json({
      error: "AceAI could not respond. Check the server configuration."
    });
  }
});

const PORT = process.env.PORT || 10000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("ACE NEXUS AI ONLINE");
});

