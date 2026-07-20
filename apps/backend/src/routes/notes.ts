import { Router } from "express";
import pool from "../db";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, title, body, created_at FROM notes ORDER BY created_at DESC"
    );
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

router.post("/", async (req, res) => {
  const { title, body } = req.body || {};
  if (!title || !body) {
    res.status(400).json({ error: "title and body are required" });
    return;
  }
  try {
    const result = await pool.query(
      "INSERT INTO notes (title, body) VALUES ($1, $2) RETURNING id, title, body, created_at",
      [title, body]
    );
    res.status(201).json(result.rows[0]);
  } catch (e) {
    res.status(500).json({ error: "Failed to create note" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM notes WHERE id = $1", [req.params.id]);
    res.status(204).send();
  } catch (e) {
    res.status(500).json({ error: "Failed to delete note" });
  }
});

export default router;
