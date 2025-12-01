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

export const elevateStatus = async (req, res) => {
  const { id } = req.params;

  if (!id) return res.status(400).json({ message: "No order ID provided" });

  try {
    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    if (order.status == "delivered")
      return res.status(400).json({ message: "Order already delivered" });

    let status;

    switch (order.status) {
      case "processing":
        status = "packing";
        break;

      case "packing":
        status = "shipped";
        break;

      case "shipped":
        status = "delivered";
        break;

      default:
        break;
    }

    const updated = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: `Order status elevated to ${status}`,
      order: updated,
    });
    await order.save();
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("elevateStatus controller error:", error);
  }
};
