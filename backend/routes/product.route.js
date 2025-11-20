import express from "express";
import {
  getFeatured,
  getProduct,
  getProducts,
  getTopRated,
  getTopSellers,
} from "../controllers/product.controller";

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProduct);
router.get("/featured", getFeatured);
router.get("/top-sellers", getTopSellers);
router.get("/top-rated", getTopRated);

export default router;
