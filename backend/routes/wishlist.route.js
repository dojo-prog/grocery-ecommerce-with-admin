import express from "express";
import { protectRoute } from "../middlewares/auth.middleware.js";
import {
  addToWishlist,
  getUserWishlistItems,
  removeFromWishlist,
} from "../controllers/wishlist.controller.js";

const router = express.Router();

router.get("/", protectRoute, getUserWishlistItems);
router.post("/:productId", protectRoute, addToWishlist);
router.delete("/:productId", protectRoute, removeFromWishlist);

export default router;
