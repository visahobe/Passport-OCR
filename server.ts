import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Increase payload size limit to accept base64 passport images
  app.use(express.json({ limit: "15mb" }));
  app.use(express.urlencoded({ limit: "15mb", extended: true }));

  // Initialize Gemini API client lazily
  let ai: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        throw new Error("GEMINI_API_KEY environment variable is not set or has placeholder value.");
      }
      ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return ai;
  }

  // API Route: Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Server is running smoothly" });
  });

  // API Route: Passport OCR using Gemini
  app.post("/api/ocr", async (req, res) => {
    const { imageBase64, mimeType } = req.body;

    if (!imageBase64) {
      return res.status(400).json({ error: "Missing imageBase64 in request body" });
    }

    try {
      const client = getGeminiClient();

      // Clean the base64 prefix if present
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
      const finalMimeType = mimeType || "image/jpeg";

      const prompt = `Analyze this Bangladesh Passport image. It can be the biographical data page (MRP or e-Passport) or the emergency contact/address page (back page).
Extract all possible passport details carefully. If any details are not present or readable, return them as empty strings. Do not hallucinate or guess.

Please format dates in the standard "DD MMM YYYY" format (e.g., "09 Jun 2026", "20 Dec 1978") if found.
For Place of Issue, it's typically "DIP/Dhaka", "DIP/Bogura", etc.
For Sex, return "Male" or "Female".
For Nationality, return "Bangladeshi".
For Permanent Address, look for the parent's names, spouse name, and permanent address block which might be visible on the back page, and format it cleanly.
For Personal No, look for the National ID (NID) or personal identification number.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          {
            inlineData: {
              mimeType: finalMimeType,
              data: cleanBase64,
            },
          },
          { text: prompt },
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              fullName: {
                type: Type.STRING,
                description: "The full name of the passport holder in English (e.g. MD MOKSHED ALI)",
              },
              passportNumber: {
                type: Type.STRING,
                description: "The passport number (typically 9 characters, e.g. A22562514)",
              },
              previousPassport: {
                type: Type.STRING,
                description: "Previous passport number if mentioned, otherwise leave empty",
              },
              dateOfIssue: {
                type: Type.STRING,
                description: "Date of issue (e.g. 09 Jun 2026)",
              },
              dateOfExpiry: {
                type: Type.STRING,
                description: "Date of expiry (e.g. 08 Jun 2036)",
              },
              nationality: {
                type: Type.STRING,
                description: "Nationality, typically Bangladeshi",
              },
              personalNo: {
                type: Type.STRING,
                description: "Personal Number or National ID / NID number if present",
              },
              placeOfIssue: {
                type: Type.STRING,
                description: "Place of issue (e.g. DIP/Dhaka)",
              },
              dateOfBirth: {
                type: Type.STRING,
                description: "Date of birth (e.g. 20 Dec 1978)",
              },
              placeOfBirth: {
                type: Type.STRING,
                description: "Place of birth (e.g. Bogura)",
              },
              sex: {
                type: Type.STRING,
                description: "Gender/Sex, Male or Female",
              },
              permanentAddress: {
                type: Type.STRING,
                description: "Clean permanent address of the holder, if visible on page 2 / back page",
              },
            },
            required: [
              "fullName",
              "passportNumber",
              "previousPassport",
              "dateOfIssue",
              "dateOfExpiry",
              "nationality",
              "personalNo",
              "placeOfIssue",
              "dateOfBirth",
              "placeOfBirth",
              "sex",
              "permanentAddress",
            ],
          },
        },
      });

      const jsonText = response.text?.trim() || "{}";
      const parsedData = JSON.parse(jsonText);

      return res.json({ success: true, data: parsedData });
    } catch (error: any) {
      console.error("Gemini OCR Error:", error.message);
      // If the API key is missing or there was an error, we supply a helpful error message but allow the frontend to continue
      return res.status(500).json({
        success: false,
        error: error.message || "Unknown error occurred during OCR scanning",
        apiKeyMissing: !process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY"
      });
    }
  });

  // Vite integration for dev server or static server for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
