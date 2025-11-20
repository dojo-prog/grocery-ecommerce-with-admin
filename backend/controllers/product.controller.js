import Product from "../models/product.model.js";

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({});

    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getAllProducts controller error:", error);
  }
};

export const getFeatured = async (req, res) => {
  try {
    const products = await Product.find({ isFeatured: true });

    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getFeatured controller error:", error);
  }
};
