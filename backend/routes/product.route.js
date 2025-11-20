import express from "express";
import {
  getFeatured,
  getProduct,
  getProducts,
  getRecentlyAdded,
  getTopRated,
  getTopSellers,
  getTrending,
} from "../controllers/product.controller";

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProduct);
router.get("/featured", getFeatured);
router.get("/top-sellers", getTopSellers);
router.get("/top-rated", getTopRated);
router.get("/trending", getTrending);
router.get("/recently-added", getRecentlyAdded);

export default router;
