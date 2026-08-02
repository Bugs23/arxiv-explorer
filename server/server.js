// Express API for arXiv Explorer.

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDb from "./db.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

connectDb();

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
