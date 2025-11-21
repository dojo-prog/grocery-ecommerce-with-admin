import cloudinary from "../lib/cloudinary.js";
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

export const createCategory = async (req, res) => {
  const { name, description, color, image } = req.body;
  if (!name || !description || !color || !image)
    return res.status(400).json({ message: "Incomplete fields passed" });

  try {
    const cloudinaryResponse = await cloudinary.uploader.upload(image, {
      folder: "grocery-website/categories",
    });

    const imageUrl = cloudinaryResponse.secure_url;
    const imagePublicId = cloudinaryResponse.public_id;

    const category = await Category.create({
      name,
      description,
      color,
      imageUrl,
      imagePublicId,
    });

    res
      .status(201)
      .json({ success: true, message: "Category created", category });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("createCategory controller error:", error);
  }
};
