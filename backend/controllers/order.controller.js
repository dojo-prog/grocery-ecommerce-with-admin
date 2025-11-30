import Order from "../models/order.model.js";

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({});

    res.status(200).json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ message: "Serveer Error" });
    console.error("getAllOrders controller error:", error);
  }
};

export const getUserOrders = async (req, res) => {
  const user = req.user;

  try {
    const orders = await Order.find({ userId: user._id });

    res.status(200).json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.log("getUserOrders controller error:", error);
  }
};
