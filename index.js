// index.js
import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";

// Load .env at the very start
dotenv.config();

console.log("Loaded secret:", process.env.STUDENT_SECRET); // debug line

const app = express();
app.use(bodyParser.json());

// Use the secret from .env
const STUDENT_SECRET = process.env.STUDENT_SECRET;

app.post("/api-endpoint", (req, res) => {
  const { secret, email, task, round } = req.body || {};

  if (secret !== STUDENT_SECRET) {
    return res.status(401).json({ error: "Invalid secret" });
  }

  console.log("✅ Received task:", task, "round:", round, "for:", email);
  res.status(200).json({ status: "accepted" });
});

app.listen(3000, () => console.log("🚀 Server running on port 3000"));
