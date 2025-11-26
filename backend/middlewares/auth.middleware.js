import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/user.model.js";

dotenv.config();

export const protectRoute = async (req, res, next) => {
  try {
    const { accessToken } = req.cookies;

    if (!accessToken) {
      return res
        .status(401)
        .json({ message: "Unauthorized - No accessToken found" });
    }

    let decoded;
    try {
      decoded = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
    } catch (error) {
      if (error.name == "TokenExpiredError") {
        return res
          .status(401)
          .json({ message: "Unauthorized - Invalid access token" });
      }
    }

    const user = await User.findById(decoded.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    req.user = user;

    req.user.normalized = {
      id: user._id,
      fname: user.fname,
      lname: user.lname,
      email: user.email,
      role: user.role,
      wishlistItems: user.wishlistItems,
      cartItems: user.cartItems,
    };

    next();
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("protectRoute middleware error:", error);
  }
};

export const adminRoute = async (req, res, next) => {
  try {
    const user = req.user;

    if (user.role !== "admin")
      return res
        .status(403)
        .json({ message: "You are not authorized to access this resource" });

    next();
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("adminRoute middleware error:", error);
  }
};
