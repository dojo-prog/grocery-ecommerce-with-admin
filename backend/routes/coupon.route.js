import express from "express";
import { protectRoute } from "../middlewares/auth.middleware.js";
import {
  getCoupons,
  validateCoupon,
} from "../controllers/coupon.controller.js";

const router = express.Router();

router.get("/", protectRoute, getCoupons);
router.post("/", protectRoute, validateCoupon);

export default router;
