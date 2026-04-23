const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

app.post("/menu", async (req, res) => {
  const { name, price, category } = req.body;
  const result = await pool.query(
    "INSERT INTO menu (name, price, category) VALUES ($1,$2,$3) RETURNING *",
    [name, price, category]
  );
  res.json(result.rows[0]);
});


app.get("/menu", async (req, res) => {
  const result = await pool.query("SELECT * FROM menu");
  res.json(result.rows);
});


app.put("/menu/:id", async (req, res) => {
  const { id } = req.params;
  const { name, price, category } = req.body;

  const result = await pool.query(
    "UPDATE menu SET name=$1, price=$2, category=$3 WHERE id=$4 RETURNING *",
    [name, price, category, id]
  );
  res.json(result.rows[0]);
});



app.delete("/menu/:id", async (req, res) => {
  const { id } = req.params;

  await pool.query("DELETE FROM menu WHERE id=$1", [id]);
  res.json({ message: "Deleted successfully" });
});