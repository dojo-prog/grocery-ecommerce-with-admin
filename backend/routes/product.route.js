import express from "express";
import {
  createProduct,
  deleteProduct,
  getFeatured,
  getProduct,
  getProducts,
  getProductsByCategory,
  getRecentlyAdded,
  getTopRated,
  getTopSellers,
  getTrending,
  modifyProduct,
  toggleIsFeatured,
  toggleIsOffered,
} from "../controllers/product.controller.js";
import { protectRoute, adminRoute } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/featured", getFeatured);
router.get("/top-sellers", getTopSellers);
router.get("/top-rated", getTopRated);
router.get("/trending", getTrending);
router.get("/recently-added", getRecentlyAdded);
router.post("/", protectRoute, adminRoute, createProduct);

router.get("/:id", getProduct);
router.put("/:id", protectRoute, adminRoute, modifyProduct);
router.delete("/:id", protectRoute, adminRoute, deleteProduct);
router.patch("/feature/:id", protectRoute, adminRoute, toggleIsFeatured);
router.patch("/offer/:id", protectRoute, adminRoute, toggleIsOffered);

router.get("/category/:id", getProductsByCategory);

export default router;
