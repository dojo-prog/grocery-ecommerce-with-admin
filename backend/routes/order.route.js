import express from "express";
import { adminRoute, protectRoute } from "../middlewares/auth.middleware.js";
import {
  elevateStatus,
  getAllOrders,
  getUserOrders,
} from "../controllers/order.controller.js";

const router = express.Router();

router.get("/", protectRoute, getUserOrders);
router.get("/all-orders", protectRoute, adminRoute, getAllOrders);
router.patch("/elevate/:id", protectRoute, adminRoute, elevateStatus);

export default router;
