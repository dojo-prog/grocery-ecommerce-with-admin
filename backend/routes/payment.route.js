import express from "express";
import { protectRoute } from "../middlewares/auth.middleware.js";
import {
  checkoutSuccess,
  createCheckoutSession,
} from "../controllers/payment.controller.js";
import { validateCart } from "../middlewares/payment.middleware.js";

const router = express.Router();

router.post(
  "/checkout-session",
  protectRoute,
  validateCart,
  createCheckoutSession
);

router.post("/checkout-success", protectRoute, checkoutSuccess);

export default router;
