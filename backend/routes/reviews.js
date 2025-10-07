import express from "express";
import db from "../db.js";

const router = express.Router();

// 商品IDに紐づくレビュー取得
router.get("/:id", async (req, res) => {
  try {
    const productId = req.params.id;
    const [reviews] = await db.query(
      "SELECT id, author, rating, comment, created_at FROM reviews WHERE product_id = ? ORDER BY created_at DESC",
      [productId]
    );

    res.json(reviews);
  } catch (err) {
    console.error(err);
    res.status(500).send("DBエラー");
  }
});

export default router;
