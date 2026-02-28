import express from "express";
import dialogflow from "@google-cloud/dialogflow";
import { v4 as uuid } from "uuid";
import { franc } from "franc-min";
import langs from "langs";

const router = express.Router();

const sessionClient = new dialogflow.SessionsClient({
  keyFilename: "dialogflow-key.json",
});

const projectId = "vistasassistant-glik"; // must match "project_id" in your JSON

router.post("/", async (req, res) => {
  try {
    let { message, sessionId, languageCode } = req.body;

    // 🔹 Auto detect if no languageCode was passed
    if (!languageCode) {
      const detected = franc(message); // e.g. "hin"
      try {
        const langInfo = langs.where("3", detected); // convert to 2-letter
        if (langInfo && langInfo["1"]) {
          languageCode = langInfo["1"]; // e.g. "hi"
        } else {
          languageCode = "en"; // fallback
        }
      } catch {
        languageCode = "en";
      }
    }

    console.log(`Message: "${message}" | Detected lang: ${languageCode}`);

    const sessionPath = sessionClient.projectAgentSessionPath(
      projectId,
      sessionId || uuid()
    );

    const request = {
      session: sessionPath,
      queryInput: {
        text: {
          text: message,
          languageCode,
        },
      },
    };

    const responses = await sessionClient.detectIntent(request);
    const result = responses[0].queryResult;

    res.json({
      reply: result.fulfillmentText,
      languageCode,
      intent: result.intent?.displayName,
      confidence: result.intentDetectionConfidence,
    });
  } catch (err) {
    console.error("Dialogflow error:", err);
    res.status(500).json({ error: "Chatbot backend error" });
  }
});

export default router;
