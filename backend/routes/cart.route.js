import express from "express";
import { protectRoute } from "../middlewares/auth.middleware";
import {
  addToCart,
  getUserCartItems,
  removeFromCart,
} from "../controllers/cart.controller";

const router = express.Router();

router.get("/", protectRoute, getUserCartItems);
router.post("/:id", protectRoute, addToCart);
router.put("/:id", protectRoute, removeFromCart);

export default router;
