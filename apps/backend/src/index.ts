import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import pool from "./db";
import healthRouter from "./routes/health";
import notesRouter from "./routes/notes";

const app = express();

app.use(
  cors({
    origin: (process.env.ALLOWED_ORIGINS || "").split(",").filter(Boolean).length
      ? (process.env.ALLOWED_ORIGINS || "").split(",")
      : true,
    credentials: true
  })
);
app.use(express.json());

app.use("/health", healthRouter);
app.use("/api/notes", notesRouter);

async function initSchema() {
  const candidates = [
    path.join(__dirname, "../../database/schema.sql"),
    path.join(__dirname, "../../../database/schema.sql"),
    path.join(process.cwd(), "database/schema.sql")
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      const sql = fs.readFileSync(p, "utf-8");
      await pool.query(sql);
      console.log("Schema initialized from", p);
      return;
    }
  }
  console.warn("schema.sql not found; skipping auto-init");
}

const PORT = process.env.PORT || 3001;
app.listen(Number(PORT), "0.0.0.0", async () => {
  await initSchema();
  console.log(`Backend listening on http://0.0.0.0:${PORT}`);
});
