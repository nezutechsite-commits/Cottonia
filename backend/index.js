import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import checkoutRouter from "./routes/checkout.js";
import productsRouter from "./routes/products.js";
import reviewsRouter from "./routes/reviews.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// APIルートをマウント
app.use("/products", productsRouter);
app.use("/reviews", reviewsRouter);
app.use("/", checkoutRouter);

app.listen(3001, () => {
  console.log("Backend running at http://localhost:3001");
});