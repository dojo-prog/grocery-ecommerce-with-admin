import express from "express";
import {
  createCategory,
  getCategories,
} from "../controllers/category.controller.js";
import { adminRoute, protectRoute } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", getCategories);
router.post("/", protectRoute, adminRoute, createCategory);

export default router;
