import express from "express";
import {
  getUser,
  login,
  logout,
  refreshAccessToken,
  signup,
} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/logout", logout);
router.post("/login", login);
router.post("/profile", getUser);
router.post("/refresh", refreshAccessToken);

export default router;
