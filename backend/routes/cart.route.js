import express from "express";
import { protectRoute } from "../middlewares/auth.middleware";
import { getUserCartItems } from "../controllers/cart.controller";

const router = express.Router();

router.get("/", protectRoute, getUserCartItems);

export default router;
