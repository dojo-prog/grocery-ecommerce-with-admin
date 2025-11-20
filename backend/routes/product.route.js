import express from "express";
import {
  getFeatured,
  getProduct,
  getProducts,
} from "../controllers/product.controller";

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProduct);
router.get("/featured", getFeatured);

export default router;
