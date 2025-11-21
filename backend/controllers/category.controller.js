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

export const modifyCategory = async (req, res) => {
  const { id } = req.params;
  const { modified, original } = req.body;

  if (!id) return res.status(400).json({ message: "No category ID provided" });
  if (!modified || !original)
    return res.status(400).json({ message: "Incomplete fields passed" });

  const changes = {};

  for (const key of Object.keys(original)) {
    if (original[key] !== modified[key]) {
      changes.key = modified[key];
    }
  }

  try {
    if (modified.image && modified.image !== original.imageUrl) {
      const cloudinaryResponse = await cloudinary.uploader.upload(
        modified.image,
        { folder: "grocery-website/categories" }
      );

      changes.imageUrl = cloudinaryResponse.secure_url;
      changes.imagePublicId = cloudinaryResponse.public_id;

      await cloudinary.uploader.destroy(original.imagePublicId);

      if (Object.keys(changes) === 0)
        return res.status(400).json({ messages: "No changes has been made" });

      const category = await Category.findByIdAndUpdate(id, changes, {
        new: true,
      });

      res.status(200).json({
        success: true,
        message: `Category (${id}) modified`,
        category,
      });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("modifyCategory controller error:", error);
  }
};

export const deleteCategory = async (req, res) => {
  const { id } = req.params;
  if (!id) return res.status(400).json({ message: "No category ID provided" });

  try {
    const category = await Category.findByIdAndDelete(id);
    await cloudinary.uploader.destroy(category.imagePublicId);

    res
      .status(200)
      .json({ success: true, message: `Category (${id}) deleted` });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("deleteCategory controller error:", error);
  }
};
