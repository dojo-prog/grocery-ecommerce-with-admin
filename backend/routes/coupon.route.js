import express from "express";
import { protectRoute } from "../middlewares/auth.middleware";
import { getCoupons } from "../controllers/coupon.controller";

const router = express.Router();

router.get("/", protectRoute, getCoupons);

export default router;
