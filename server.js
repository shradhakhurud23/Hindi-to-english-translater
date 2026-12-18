require("dotenv").config();

const express = require("express");
const OpenAI = require("openai");
const path = require("path");

const app = express();
const port = Number(process.env.PORT) || 3000;
const maxTextLength = 5000;

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/translate", async (req, res) => {
  const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";

  if (!text) {
    return res.status(400).json({ error: "Enter some Hindi text to translate." });
  }

  if (text.length > maxTextLength) {
    return res.status(400).json({
      error: `Text must be ${maxTextLength} characters or fewer.`,
    });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({
      error: "The translator is not configured yet. Add your OpenAI API key to the .env file.",
    });
  }

  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Translate the user's Hindi text into clear, natural English. Preserve its meaning and tone. Return only the English translation.",
        },
        { role: "user", content: text },
      ],
    });

    const translation = completion.choices[0]?.message?.content?.trim();
    if (!translation) {
      console.error("OpenAI returned an empty translation.");
      return res.status(502).json({
        error: "The translation service returned an empty result. Please try again.",
      });
    }

    return res.json({ translation });
  } catch (error) {
    console.error("Translation request failed:", error.message);
    return res.status(502).json({
      error: "Translation failed. Check your API configuration and try again.",
    });
  }
});

app.listen(port, () => {
  console.log(`Hindi-English Translator is running at http://localhost:${port}`);
});
