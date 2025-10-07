import express from "express";
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2022-11-15",
});

// チェックアウトセッション作成
router.post("/create-checkout-session", async (req, res) => {
  const {items, email, user} = req.body;

  try {
    const line_items = items.map(item => ({
      price_data: {
        currency: "jpy",
        product_data: {
          name: item.product.name,
          images: [item.product.image],
        },
        unit_amount: item.product.price,
      },
      quantity: item.qty,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      customer_email: email,
      success_url: "your_url",
      cancel_url: "your?_url",
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Checkout Session 作成失敗" });
  }
});

export default router;
