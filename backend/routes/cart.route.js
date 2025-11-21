import express from "express";
import { protectRoute } from "../middlewares/auth.middleware";
import {
  addToCart,
  getUserCartItems,
  removeFromCart,
  updateQuantity,
} from "../controllers/cart.controller";

const router = express.Router();

router.get("/", protectRoute, getUserCartItems);
router.post("/:id", protectRoute, addToCart);
router.patch("/:id", protectRoute, removeFromCart);
router.patch("/:id", protectRoute, updateQuantity);

export default router;
