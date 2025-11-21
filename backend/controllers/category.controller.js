import Category from "../models/category.model.js";

export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({});

    res.status(200).json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getCategories controller error:", error);
  }
};
