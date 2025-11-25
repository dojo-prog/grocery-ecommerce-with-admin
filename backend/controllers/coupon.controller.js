import Coupon from "../models/coupon.model.js";

export const getCoupons = async (req, res) => {
  const user = req.user;

  try {
    const coupons = await Coupon.find({ userId: user.id, isActive: true });

    res.status(200).json({ coupons });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getCoupons controller error:", error);
  }
};

export const validateCoupon = async (req, res) => {
  const { code } = req.body;
  const user = req.user;

  if (!code)
    return res.status(400).json({ message: "No coupon code provided" });

  try {
    const coupon = await Coupon.findOne({
      code: code,
      userId: user._id,
      isActive: true,
    });

    if (!coupon) return res.status(404).json({ message: "Coupon not found" });

    if (coupon.expirationDate < new Date()) {
      (coupon.isActive = false), await coupon.save();
      return res.status(400).json({ message: "Invalid coupon: Expired" });
    }

    res.status(200).json({
      message: "Coupon is valid",
      code: coupon.code,
      discountPercentage: coupon.discountPercentage,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("validateCoupon controller error:", error);
  }
};
