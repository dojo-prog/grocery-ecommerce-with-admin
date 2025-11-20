import express from "express";
import { getAllProducts, getFeatured } from "../controllers/product.controller";

const router = express.Router();

router.get("/", getAllProducts);
router.get("/featured", getFeatured);

export default router;
