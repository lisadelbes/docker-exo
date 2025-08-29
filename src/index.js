import express from "express";
import { query, ping } from "./db.js";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/healthz", async (req, res) => {
  try { return res.json({ ok: await ping() }); }
  catch (e) { return res.status(500).json({ ok: false, error: e.message }); }
});

app.get("/todos", async (_req, res) => {
  const { rows } = await query("SELECT * FROM todos ORDER BY id DESC");
  res.json(rows);
});

app.post("/todos", async (req, res) => {
  const { title } = req.body || {};
  if (!title) return res.status(400).json({ error: "title requis" });
  const { rows } = await query(
    "INSERT INTO todos (title) VALUES ($1) RETURNING *",
    [title]
  );
  res.status(201).json(rows[0]);
});

app.patch("/todos/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { done } = req.body ?? {};
  const { rows } = await query(
    "UPDATE todos SET done = COALESCE($1, done) WHERE id = $2 RETURNING *",
    [done, id]
  );
  if (!rows.length) return res.status(404).json({ error: "not found" });
  res.json(rows[0]);
});

app.delete("/todos/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { rowCount } = await query("DELETE FROM todos WHERE id = $1", [id]);
  if (!rowCount) return res.status(404).json({ error: "not found" });
  res.status(204).end();
});

app.listen(PORT, () => console.log(`API listening on :${PORT}`));
