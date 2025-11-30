import express from "express";
import { protectRoute } from "../middlewares/auth.middleware";
import {
  createAddress,
  deleteAddress,
  getUserAddresses,
} from "../controllers/address.controller";

const router = express.Router();

router.get("/", protectRoute, getUserAddresses);
router.post("/:id", protectRoute, createAddress);
router.delete("/:id", protectRoute, deleteAddress);

export default router;
