import express from "express";
import { protectRoute } from "../middlewares/auth.middleware.js";
import { getUserOrders } from "../controllers/order.controller.js";

const router = express.Router();

router.get("/", protectRoute, getUserOrders);

export default router;
