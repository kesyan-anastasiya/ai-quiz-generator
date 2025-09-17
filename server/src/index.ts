import express from "express";
import cors from "cors";
import multerPkg from "multer";
import upload from "./middleware/upload";
import pdfParse from "pdf-parse";
import OpenAI from "openai";
import { makePrompt, prepareSourceText } from "./lib/prompt";
import dotenv from "dotenv";


dotenv.config();

const app = express();
app.use(cors());
const PORT = process.env.PORT ?? 3000;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

app.post(
  "/api/generate-quiz",
  upload.single("file"),
  async (req, res, next) => {
    try {
      let sourceText = (req.body?.text ?? "").toString().trim();

      if (!sourceText && req.file?.buffer) {
        const pdf = await pdfParse(req.file.buffer);
        sourceText = (pdf.text ?? "").trim();
      }

      if (!sourceText) {
        return res.status(400).json({ error: "No text or file provided" });
      }

      const preparedText = prepareSourceText(sourceText);
      const prompt = makePrompt(preparedText);

      const aiResponse = await openai.responses.create({
        model: "gpt-4o-mini",
        input: prompt,
        temperature: 0.2,
      });

      const raw = aiResponse.output_text ?? "";

      let quiz: unknown;
      try {
        quiz = JSON.parse(raw);
      } catch {
        const m = raw.match(/\[[\s\S]*\]/);
        quiz = m ? JSON.parse(m[0]) : null;
      }

      if (!Array.isArray(quiz)) {
        return res.status(502).json({ error: "AI return invalid JSON" });
      }

      return res.json(quiz);
    } catch (error) {
      next(error);
    }
  }
);

app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    if (err instanceof multerPkg.MulterError) {
      return res.status(400).json({ error: "File too large" });
    }
    if (err?.message?.includes("Unexpected field") || err?.message?.includes("Invalid file type")) {
      return res.status(400).json({ error: err.message });
    }
    next(err);
  }
);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
