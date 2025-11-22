import express from "express";
import { protectRoute } from "../middlewares/auth.middleware.js";
import {
  addToCart,
  clearCart,
  getUserCartItems,
  removeFromCart,
  updateQuantity,
} from "../controllers/cart.controller.js";

const router = express.Router();

router.get("/", protectRoute, getUserCartItems);
router.post("/:id", protectRoute, addToCart);
router.patch("/:id", protectRoute, removeFromCart);
router.patch("/:id", protectRoute, updateQuantity);
router.put("/clear", protectRoute, clearCart);

export default router;
