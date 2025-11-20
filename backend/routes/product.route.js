import express from "express";
import { getFeatured, getProducts } from "../controllers/product.controller";

const router = express.Router();

router.get("/", getProducts);
router.get("/featured", getFeatured);

export default router;
