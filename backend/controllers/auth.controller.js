import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import redis from "../lib/redis.js";
import Coupon from "../models/coupon.model.js";

export const signup = async (req, res) => {
  const { fname, lname, email, password, cpassword } = req.body;

  if (!fname || !lname || !email || !password || !cpassword) {
    return res.status(400).json({ message: "Incomplete credentials provided" });
  }

  if (password !== cpassword) {
    return res.status(400).json({ message: "Passwords does not match" });
  }

  try {
    const existingEmail = await User.findOne({ email });

    if (existingEmail) {
      return res.status(400).json({ message: "Email already used" });
    }

    const newUser = await User.create({
      fname,
      lname,
      email,
      password,
    });

    await handleTokens(res, newUser._id);

    await Coupon.create({
      userId: newUser._id,
      code: "GIFT" + Math.random().toString(36).substring(2, 8).toUpperCase(),
      discountPercentage: 10,
      expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    });

    res.status(200).json({
      success: true,
      message: "signup successful",
      user: { id: newUser._id, fname, lname, email, role: "customer" },
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("signup controller error:", error);
  }
};

export const logout = async (req, res) => {
  try {
    const { refreshToken } = req.cookies;
    if (!refreshToken) {
      clearAuthCookies(res);
      return res.status(200).json({ message: "User already logged out" });
    }

    try {
      const decoded = jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET
      );
      await redis.del(`auth:refreshToken:${decoded.userId}`);
    } catch (error) {
      console.warn("Invalid or expired refresh token during logout");
    }

    clearAuthCookies(res);
    res.status(200).json({ message: "Logout successful" });
  } catch (error) {}
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Incomplete credentials provided" });

  try {
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res.status(400).json({ message: "Invalid email or password" });

    await handleTokens(res, user._id);

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        fname: user.fname,
        lname: user.lname,
        email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("login controller error:", error);
  }
};

export const getUser = async (req, res) => {
  try {
    const user = req.user;
    if (!user)
      return res.status(401).json({ message: "Unauthorized - User not found" });

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        fname: user.fname,
        lname: user.lname,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getUser controller error:", error);
  }
};

export const refreshAccessToken = async (req, res) => {
  const { refreshToken } = req.cookies;
  if (!refreshToken)
    return res
      .status(401)
      .json({ message: "Unauthorized - Invalid or missing refresh token" });

  try {
    let decoded;
    try {
      decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    } catch (error) {
      return res
        .status(401)
        .json({ message: "Unauthorized - Invalid refresh token" });
    }

    const redisRefreshToken = await redis.get(
      `auth:refreshToken:${decoded.userId}`
    );

    if (refreshToken !== redisRefreshToken)
      return res
        .status(401)
        .json({ message: "Unauthorized - Invalid refresh token" });

    const accessToken = jwt.sign(
      { userId: decoded.userId },
      process.env.ACCESS_TOKEN_SECRET,
      {
        expiresIn: "15m",
      }
    );
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 15 * 60 * 1000,
    });

    res
      .status(200)
      .json({ success: true, message: "Successful access token refresh" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("refreshAccessToken error:", error);
  }
};

export const adminLogin = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "All fields are required" });

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "Admin user not found" });
    if (user.role !== "admin")
      res.status(400), json({ message: "Unauthorized - Admin access only" });
    if (!(await user.comparePassword(password)))
      res.status(400).json({ message: "Invalid email or password" });

    await handleTokens(res, user._id);

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        fname: user.fname,
        lname: user.lname,
        email,
        role: user.role,
      },
    });
  } catch (error) {}
};

// Helpers
const generateAuthTokens = async (userId) => {
  const accessToken = jwt.sign({ userId }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: "15m",
  });

  const refreshToken = jwt.sign({ userId }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: "3d",
  });

  return { accessToken, refreshToken };
};

const saveRefreshToRedis = async (userId, refreshToken) => {
  await redis.set(
    `auth:refreshToken:${userId}`,
    refreshToken,
    "EX",
    3 * 24 * 60 * 60
  );
};

const saveTokensToCookies = async (res, accessToken, refreshToken) => {
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 3 * 24 * 60 * 60 * 1000,
  });
};

const clearAuthCookies = async (res) => {
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: process.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 15 * 60 * 60 * 1000,
  });
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 3 * 24 * 60 * 60 * 1000,
  });
};

const handleTokens = async (res, userId) => {
  try {
    const { accessToken, refreshToken } = await generateAuthTokens(userId);
    await saveRefreshToRedis(userId, refreshToken);
    saveTokensToCookies(res, accessToken, refreshToken);
  } catch (error) {
    throw error;
  }
};
