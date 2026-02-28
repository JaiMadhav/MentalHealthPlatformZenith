import express from "express";
import chatbotRoute from "./routes/chatbox.js";

const app = express();
app.use(express.json());

import cors from "cors";

app.use(cors({ origin: "http://localhost:3000" }));
// Mount chatbot route
app.use("/api/chatbox", chatbotRoute);

app.listen(5000, () => console.log("Server running on port 5000"));
