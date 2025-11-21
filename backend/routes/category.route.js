import express from "express";
import {
  createCategory,
  deleteCategory,
  getCategories,
  modifyCategory,
} from "../controllers/category.controller.js";
import { adminRoute, protectRoute } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", getCategories);
router.post("/", protectRoute, adminRoute, createCategory);
router.put("/:id", protectRoute, adminRoute, modifyCategory);
router.delete("/:id", protectRoute, adminRoute, deleteCategory);

export default router;
