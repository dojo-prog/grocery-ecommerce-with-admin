import express from "express";
import dotenv from "dotenv";
import connectDB from "./lib/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.route.js";
import productRouter from "./routes/product.route.js";
import categoryRouter from "./routes/category.route.js";
import couponRouter from "./routes/coupon.route.js";
import wishlistRouter from "./routes/wishlist.route.js";
import cartRouter from "./routes/cart.route.js";
import paymentRoute from "./routes/payment.route.js";
import analyticRoute from "./routes/analytic.route.js";
import orderRoute from "./routes/order.route.js";
import addressRoute from "./routes/address.route.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT;

app.use(express.json({ limit: "3mb" }));
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/products", productRouter);
app.use("/api/category", categoryRouter);
app.use("/api/coupon", couponRouter);
app.use("/api/wishlist", wishlistRouter);
app.use("/api/cart", cartRouter);
app.use("/api/payment", paymentRoute);
app.use("/api/analytic", analyticRoute);
app.use("/api/order", orderRoute);
app.use("/api/address", addressRoute);

app.listen(PORT, () => {
  console.log(`Server running on :${PORT}`);
  connectDB();
});
