const express = require("express");

const app = express();
const PORT = process.env.PORT || 10000;
const allowedOrigins = (process.env.ALLOWED_ORIGIN || "")
  .split(",")
  .map(origin => origin.trim())
  .filter(Boolean);

app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin || "*");
  }
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.get("/", (req, res) => {
  res.json({
    application: "AI Smart Hub API",
    status: "running",
    endpoints: ["/api/health", "/api/contact"]
  });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", application: "AI Smart Hub API" });
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};
  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 80) {
    return res.status(400).json({ error: "Please enter a name between 2 and 80 characters." });
  }
  if (typeof email !== "string" || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }
  if (typeof message !== "string" || message.trim().length < 5 || message.trim().length > 2000) {
    return res.status(400).json({ error: "Please enter a message between 5 and 2000 characters." });
  }

  // Assessment demo endpoint: validates the message but does not store it or email it.
  return res.status(202).json({
    success: true,
    message: "Thank you! Your message was received by the AI Smart Hub demonstration API."
  });
});

app.use((req, res) => res.status(404).json({ error: "Endpoint not found." }));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`AI Smart Hub API listening on port ${PORT}`);
});
