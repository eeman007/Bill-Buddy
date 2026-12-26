import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

const MAX_BASE64_LENGTH = 14 * 1024 * 1024; // ~10MB binary image

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } },
});

const BILL_ANALYSIS_SCHEMA = {
  type: "object",
  properties: {
    isBill: {
      type: "boolean",
      description:
        "True if the image is a readable electricity/utility bill. False if it is not a bill or is too blurry/blank to read.",
    },
    unreadableReason: {
      type: "object",
      properties: {
        en: { type: "string" },
        ur: { type: "string" },
      },
      required: ["en", "ur"],
    },
    utilityName: {
      type: "string",
      description:
        "Short utility company name such as LESCO, K-Electric, GEPCO, FESCO, IESCO, MEPCO, PESCO, HESCO, SEPCO, QESCO, or empty string if unclear.",
    },
    billingMonth: {
      type: "object",
      properties: {
        en: { type: "string" },
        ur: { type: "string" },
      },
      required: ["en", "ur"],
    },
    consumerName: {
      type: "string",
      description: "Consumer name if clearly visible, otherwise empty string.",
    },
    referenceNumber: {
      type: "string",
      description: "Reference/consumer number if clearly visible, otherwise empty string.",
    },
    amountToPay: {
      type: "number",
      description: "Payable within due date in PKR. Use -1 if not clearly visible.",
    },
    amountAfterDueDate: {
      type: "number",
      description: "Payable after due date in PKR. Use -1 if not clearly visible.",
    },
    dueDate: {
      type: "object",
      properties: {
        en: { type: "string" },
        ur: { type: "string" },
      },
      required: ["en", "ur"],
    },
    unitsUsed: {
      type: "number",
      description: "Total kWh units consumed. Use -1 if not clearly visible.",
    },
    tariffLabel: {
      type: "object",
      properties: {
        en: { type: "string" },
        ur: { type: "string" },
      },
      required: ["en", "ur"],
    },
    whyThisAmount: {
      type: "object",
      properties: {
        en: { type: "string" },
        ur: { type: "string" },
      },
      required: ["en", "ur"],
    },
    charges: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          category: {
            type: "string",
            enum: ["energy", "fpa", "taxes", "other"],
          },
          label: {
            type: "object",
            properties: {
              en: { type: "string" },
              ur: { type: "string" },
            },
            required: ["en", "ur"],
          },
          amount: {
            type: "number",
            description: "PKR amount as a number. Use -1 if not clearly visible. Negative credits allowed only if explicitly shown as a credit/rebate line.",
          },
          isReadable: {
            type: "boolean",
            description: "True if this amount is clearly readable on the bill. False if blurry, smudged, or guessed.",
          },
          explanation: {
            type: "object",
            properties: {
              en: { type: "string" },
              ur: { type: "string" },
            },
            required: ["en", "ur"],
          },
        },
        required: ["id", "category", "label", "amount", "isReadable", "explanation"],
      },
    },
    tips: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: {
            type: "object",
            properties: {
              en: { type: "string" },
              ur: { type: "string" },
            },
            required: ["en", "ur"],
          },
          description: {
            type: "object",
            properties: {
              en: { type: "string" },
              ur: { type: "string" },
            },
            required: ["en", "ur"],
          },
        },
        required: ["title", "description"],
      },
    },
    suggestedQuestions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          en: { type: "string" },
          ur: { type: "string" },
        },
        required: ["en", "ur"],
      },
    },
  },
  required: [
    "isBill",
    "unreadableReason",
    "utilityName",
    "billingMonth",
    "consumerName",
    "referenceNumber",
    "amountToPay",
    "amountAfterDueDate",
    "dueDate",
    "unitsUsed",
    "tariffLabel",
    "whyThisAmount",
    "charges",
    "tips",
    "suggestedQuestions",
  ],
};

function sanitizeBase64(raw: string): string {
  const commaIdx = raw.indexOf(",");
  if (raw.startsWith("data:") && commaIdx !== -1) {
    return raw.slice(commaIdx + 1).trim();
  }
  return raw.trim();
}

function getFriendlyApiError(err: unknown): { status: number; message: string } {
  const text = err instanceof Error ? err.message : String(err);
  const lower = text.toLowerCase();

  if (lower.includes("api_key_invalid") || lower.includes("permission_denied") || lower.includes("403")) {
    return {
      status: 500,
      message:
        "Bill analysis service is unavailable right now. Please verify the API key in Settings > Secrets.",
    };
  }
  if (lower.includes("resource_exhausted") || lower.includes("429")) {
    return {
      status: 429,
      message:
        "Too many requests right now. Please wait a moment and try again.",
    };
  }
  if (lower.includes("json")) {
    return {
      status: 502,
      message:
        "We had trouble organizing the details from this photo. Please try again with a clearer photo.",
    };
  }
  return {
    status: 500,
    message:
      "We could not read the bill right now. Please check your connection and try again.",
  };
}

function extractBillJson(text: string | undefined): Record<string, unknown> {
  if (!text) {
    throw new Error("Empty JSON response from model");
  }
  const trimmed = text.trim();
  const unfenced = trimmed.startsWith("```")
    ? trimmed.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "")
    : trimmed;
  return JSON.parse(unfenced) as Record<string, unknown>;
}

const app = express();
app.use(express.json({ limit: "16mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/analyze-bill", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error:
          "API key is not configured yet. Please check Settings > Secrets.",
      });
      return;
    }

    const { imageBase64, mimeType } = req.body ?? {};
    if (typeof imageBase64 !== "string" || typeof mimeType !== "string") {
      res.status(400).json({
        error: "Please upload a valid bill photo.",
      });
      return;
    }

    const normalizedMime = mimeType.toLowerCase() === "image/jpg" ? "image/jpeg" : mimeType.toLowerCase();
    if (!ALLOWED_MIME_TYPES.has(normalizedMime)) {
      res.status(400).json({
        error: "Please upload a JPG, PNG, or WebP photo of your electricity bill.",
      });
      return;
    }

    const cleanBase64 = sanitizeBase64(imageBase64);
    if (!cleanBase64 || cleanBase64.length > MAX_BASE64_LENGTH) {
      res.status(400).json({
        error: "This image is too large. Please upload a photo under 10 MB.",
      });
      return;
    }

    const systemInstruction = [
      "You are Bill Buddy, a warm, trustworthy helper that explains Pakistani electricity bills (LESCO, K-Electric, GEPCO, FESCO, IESCO, MEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO) in very simple, everyday English AND natural, easy-to-read Urdu (اردو).",
      "Your audience is families in Pakistan, including older parents and beginners who find utility bills confusing.",
      "CRITICAL ACCURACY RULES:",
      "- Never guess or invent numbers that are blurry, cut off, or missing. If a total/field is unreadable, set amountToPay, amountAfterDueDate, or unitsUsed to -1, and set isReadable=false (amount=-1) on any unclear charge line.",
      "- If the image is NOT an electricity bill (e.g., selfie, receipt, scenery, blank page) or is completely unreadable, set isBill=false and provide a kind, helpful unreadableReason in both English and Urdu.",
      "- When reading a real bill, extract every major visible charge line (such as Cost of Electricity / Energy Charges, Fuel Price Adjustment / FPA, Quarterly Tariff Adjustment / QTA, Electricity Duty, Sales Tax / GST, Further Tax, TV Fee, FC Surcharge, Meter Rent, Arrears, or Late Payment Surcharge). Map each line to one category: 'energy' (base electricity cost), 'fpa' (fuel price or quarterly tariff adjustment), 'taxes' (GST, sales tax, electricity duty, income tax, further tax), or 'other' (TV fee, FC surcharge, meter rent, arrears, service charges).",
      "- Write 'whyThisAmount' in 2 to 3 short, friendly, reassuring sentences explaining what drove this bill most (units consumed, taxes, fuel adjustments, slab jump, or arrears).",
      "- Write each charge 'explanation' as one crisp, plain-language sentence with zero jargon.",
      "- Provide exactly 4 practical, realistic electricity-saving tips tailored to this bill's units and season for a Pakistani household (e.g., inverter AC temperature, ironing during off-peak hours, avoiding standby loads, staying under slab limits).",
      "- Provide exactly 4 short, tappable follow-up questions a family member might actually ask about THIS bill.",
      "- Use standard Latin digits (e.g., 412, 18,450) in both English and Urdu text so numbers stay instantly recognizable for everyone in Pakistan.",
    ].join("\n");

    const promptText =
      "Read this electricity bill photo carefully and extract the key summary, main charges, simple explanation, saving tips, and follow-up questions in both English and Urdu.";

    const interaction = await ai.interactions.create({
      model: "gemini-helium",
      system_instruction: systemInstruction,
      input: [
        {
          type: "image",
          mime_type: normalizedMime,
          data: cleanBase64,
        },
        {
          type: "text",
          text: promptText,
        },
      ],
      generation_config: {
        thinking_level: "low",
      },
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: BILL_ANALYSIS_SCHEMA,
      },
      store: false,
    });

    const parsed = extractBillJson(interaction.output_text);

    // Normalize sentinel -1 values to null for clean client handling
    const normalized = {
      isBill: Boolean(parsed.isBill),
      unreadableReason: parsed.unreadableReason,
      utilityName: typeof parsed.utilityName === "string" ? parsed.utilityName.trim() : "",
      billingMonth: parsed.billingMonth,
      consumerName: typeof parsed.consumerName === "string" ? parsed.consumerName.trim() : "",
      referenceNumber: typeof parsed.referenceNumber === "string" ? parsed.referenceNumber.trim() : "",
      amountToPay:
        typeof parsed.amountToPay === "number" && parsed.amountToPay >= 0
          ? Math.round(parsed.amountToPay)
          : null,
      amountAfterDueDate:
        typeof parsed.amountAfterDueDate === "number" && parsed.amountAfterDueDate >= 0
          ? Math.round(parsed.amountAfterDueDate)
          : null,
      dueDate: parsed.dueDate,
      unitsUsed:
        typeof parsed.unitsUsed === "number" && parsed.unitsUsed >= 0
          ? Math.round(parsed.unitsUsed)
          : null,
      tariffLabel: parsed.tariffLabel,
      whyThisAmount: parsed.whyThisAmount,
      charges: Array.isArray(parsed.charges)
        ? parsed.charges.map((c: Record<string, unknown>, idx: number) => {
            const readable = Boolean(c.isReadable) && typeof c.amount === "number" && c.amount !== -1;
            const category =
              c.category === "energy" || c.category === "fpa" || c.category === "taxes" || c.category === "other"
                ? c.category
                : "other";
            return {
              id: typeof c.id === "string" && c.id ? c.id : `charge-${idx}`,
              category,
              label: c.label,
              amount: readable ? Math.round(c.amount as number) : null,
              isReadable: readable,
              explanation: c.explanation,
            };
          })
        : [],
      tips: Array.isArray(parsed.tips) ? parsed.tips.slice(0, 6) : [],
      suggestedQuestions: Array.isArray(parsed.suggestedQuestions)
        ? parsed.suggestedQuestions.slice(0, 4)
        : [],
    };

    res.json(normalized);
  } catch (err) {
    console.error("analyze-bill error:", err);
    const { status, message } = getFriendlyApiError(err);
    res.status(status).json({ error: message });
  }
});

app.post("/api/ask-question", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: "API key is not configured yet. Please check Settings > Secrets.",
      });
      return;
    }

    const { question, billData, history, language } = req.body ?? {};
    if (typeof question !== "string" || !question.trim()) {
      res.status(400).json({ error: "Please enter a question about your bill." });
      return;
    }
    if (question.trim().length > 600) {
      res.status(400).json({ error: "Please keep your question under 600 characters." });
      return;
    }

    const targetLang = language === "ur" ? "ur" : "en";
    const safeHistory = Array.isArray(history)
      ? history
          .slice(-6)
          .filter(
            (m): m is { role: "user" | "assistant"; text: string } =>
              Boolean(m) &&
              (m.role === "user" || m.role === "assistant") &&
              typeof m.text === "string" &&
              m.text.trim().length > 0,
          )
      : [];

    const systemInstruction = [
      "You are Bill Buddy, a calm, respectful helper explaining Pakistani electricity bills to families, including older adults and beginners.",
      targetLang === "ur"
        ? "Answer strictly in simple, natural, polite Urdu (اردو script). Keep numbers in standard digits (e.g., 18,450 or 380 units) so they are easy to read."
        : "Answer strictly in simple, warm, everyday English without jargon.",
      "Base your answer on the extracted bill summary provided below. Do not invent missing charges or numbers. If a figure is not clearly visible on the bill, politely tell the user to check their original printed bill.",
      "Keep your reply concise and clear — usually 2 to 4 short sentences. Avoid markdown headings or raw code formatting.",
    ].join("\n");

    const contextSummary = JSON.stringify({
      utilityName: billData?.utilityName || "Not clearly visible",
      billingMonth: billData?.billingMonth?.en || "",
      amountToPay: billData?.amountToPay ?? "Not clearly visible",
      amountAfterDueDate: billData?.amountAfterDueDate ?? "Not clearly visible",
      dueDate: billData?.dueDate?.en || "Not clearly visible",
      unitsUsed: billData?.unitsUsed ?? "Not clearly visible",
      tariffLabel: billData?.tariffLabel?.en || "",
      whyThisAmount: billData?.whyThisAmount?.en || "",
      charges: Array.isArray(billData?.charges)
        ? billData.charges.map((c: Record<string, unknown>) => ({
            label: (c.label as Record<string, string>)?.en || "",
            category: c.category,
            amount: c.isReadable ? c.amount : "Not clearly visible",
          }))
        : [],
    });

    const historyText = safeHistory
      .map((m) => `${m.role === "user" ? "User" : "Bill Buddy"}: ${m.text.trim()}`)
      .join("\n");

    const prompt = [
      `Bill Summary (extracted earlier):\n${contextSummary}`,
      historyText ? `\nRecent conversation:\n${historyText}` : "",
      `\nUser question: ${question.trim()}`,
    ].join("\n");

    const interaction = await ai.interactions.create({
      model: "gemini-helium",
      system_instruction: systemInstruction,
      input: prompt,
      generation_config: {
        thinking_level: "low",
      },
      store: false,
    });

    const answer = interaction.output_text?.trim();
    if (!answer) {
      throw new Error("Empty answer from model");
    }

    res.json({ answer });
  } catch (err) {
    console.error("ask-question error:", err);
    const { status, message } = getFriendlyApiError(err);
    res.status(status).json({ error: message });
  }
});

async function startServer() {
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      const indexFile = path.join(distDir, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build not found");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Bill Buddy server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
