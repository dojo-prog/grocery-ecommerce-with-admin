import express from "express";
import { protectRoute } from "../middlewares/auth.middleware.js";
import { createCheckoutSession } from "../controllers/payment.controller.js";
import { validateCart } from "../middlewares/payment.middleware.js";

const router = express.Router();

router.post(
  "/checkout-session",
  protectRoute,
  validateCart,
  createCheckoutSession
);

export default router;
