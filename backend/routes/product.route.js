import express from "express";
import {
  createProduct,
  getFeatured,
  getProduct,
  getProducts,
  getRecentlyAdded,
  getTopRated,
  getTopSellers,
  getTrending,
  modifyProduct,
} from "../controllers/product.controller.js";
import { protectRoute, adminRoute } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProduct);
router.get("/featured", getFeatured);
router.get("/top-sellers", getTopSellers);
router.get("/top-rated", getTopRated);
router.get("/trending", getTrending);
router.get("/recently-added", getRecentlyAdded);
router.post("/", protectRoute, adminRoute, createProduct);
router.put("/:id", protectRoute, adminRoute, modifyProduct);

export default router;
