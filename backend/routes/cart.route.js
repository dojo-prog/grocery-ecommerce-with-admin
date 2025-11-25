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
router.put("/clear", protectRoute, clearCart);
router.post("/:id", protectRoute, addToCart);
router.patch("/:id", protectRoute, updateQuantity);
router.delete("/:id", protectRoute, removeFromCart);

export default router;
