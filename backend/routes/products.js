import express from "express";
import db from "../db.js";

const router = express.Router();

// 商品一覧
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM products");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("DBエラー");
  }
});

// 商品詳細
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: "商品が見つかりません" });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("DBエラー");
  }
});

export default router;
