import express from "express";
import { protectRoute } from "../middlewares/auth.middleware";
import { getCoupons, validateCoupon } from "../controllers/coupon.controller";

const router = express.Router();

router.get("/", protectRoute, getCoupons);
router.post("/", protectRoute, validateCoupon);

export default router;
