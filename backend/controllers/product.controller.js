import Product from "../models/product.model.js";
import Order from "../models/order.model.js";
import cloudinary from "../lib/cloudinary.js";

export const getProducts = async (req, res) => {
  const { categoryId } = req.query;

  const query = {};

  if (categoryId) query.categoryId = categoryId;

  try {
    const products = await Product.find(query);

    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getAllProducts controller error:", error);
  }
};

export const getProduct = async (req, res) => {
  const { id } = req.params;
  if (!id) return res.status(400).json({ message: "No product ID provided" });

  try {
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    res.status(200).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getProduct controller error:", error);
  }
};

export const getProductsByCategory = async (req, res) => {
  const { id } = req.params;
  if (!id) return res.status(400).json({ message: "No category ID provided" });

  try {
    const products = await Product.find({ categoryId: id, isOffered: true });

    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getProductsByCategory controller error:", error);
  }
};

export const getFeatured = async (req, res) => {
  try {
    const products = await Product.find({ isOffered: true, isFeatured: true });

    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getFeatured controller error:", error);
  }
};

export const getTopSellers = async (req, res) => {
  try {
    const products = await Product.aggregate([
      { $match: { isOffered: true } },
      { $sort: { soldCount: -1 } },
      { $limit: 3 },
    ]);

    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getTopSellers controller error:", error);
  }
};

export const getTopRated = async (req, res) => {
  try {
    const products = await Product.aggregate([
      { $match: { isOffered: true } },
      { $sort: { rating: -1 } },
      { $limit: 3 },
    ]);

    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getTopRated controller error:", error);
  }
};

export const getTrending = async (req, res) => {
  try {
    const recentOrders = await Order.aggregate([
      { $sort: { createdAt: -1 } },
      { $limit: 10 },
    ]);
    const allProducts = await Product.find({});

    let tally = [];

    for (const ro of recentOrders) {
      for (const p of ro.products) {
        const existingp = allProducts.find(
          (ap) => ap._id.toString() === p.productId.toString()
        );
        const isOffered = existingp.isOffered;

        if (isOffered) {
          const existing = tally.find(
            (t) => t.id.toString() === p.productId.toString()
          );

          if (existing) {
            existing.quantity += p.quantity;
          } else {
            tally.push({ id: p.productId, quantity: p.quantity });
          }
        }
      }
    }

    tally = tally.sort((a, b) => b.quantity - a.quantity);
    const topThree = tally.slice(0, 3);

    const ids = topThree.map((t) => t.id);

    const products = await Product.find({ _id: { $in: ids } });
    const orderedProducts = ids.map((i) =>
      products.find((p) => p._id.toString() === i.toString())
    );

    res.status(200).json({ success: true, products: orderedProducts });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getTrendings controller error:", error);
  }
};

export const getRecentlyAdded = async (req, res) => {
  try {
    const products = await Product.aggregate([
      { $match: { isOffered: true } },
      { $sort: { createdAt: -1 } },
      { $limit: 3 },
    ]);

    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getRecentlyAdded controller error:", error);
  }
};

export const createProduct = async (req, res) => {
  const { name, description, image, categoryId, price, stockLevel } = req.body;
  if (!name || !description || !image || !categoryId || !price || !stockLevel) {
    return res.status(400).json({ message: "Incomplete fields passed" });
  }

  try {
    const cloudinaryResponse = await cloudinary.uploader.upload(image, {
      folder: "grocery-website/products",
    });

    const imageUrl = cloudinaryResponse.secure_url;
    const imagePublicId = cloudinaryResponse.public_id;

    const product = await Product.create({
      name,
      description,
      imageUrl,
      imagePublicId,
      categoryId,
      price,
      stockLevel,
    });

    res.status(201).json({
      success: true,
      message: `Product (${name}) created successfully`,
      product,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("createProduct controller error:", error);
  }
};

export const modifyProduct = async (req, res) => {
  const { modified, original } = req.body;
  const { id } = req.params;

  if (!modified || !original)
    return res.status(400).json({ message: "Incomplete field passed" });

  if (!id) return res.status.json({ message: "Product ID not provided" });

  const changes = {};

  ["name", "description", "categoryId", "price", "stockLevel"].forEach(
    (key) => {
      if (original[key] !== modified[key]) {
        changes[key] = modified[key];
      }
    }
  );

  try {
    if (modified.image !== "" && modified.image !== original.imageUrl) {
      const cloudinaryResponse = await cloudinary.uploader.upload(
        modified.image,
        { folder: "grocery-website/products" }
      );

      changes.imageUrl = cloudinaryResponse.secure_url;
      changes.imagePublicId = cloudinaryResponse.public_id;

      await cloudinary.uploader.destroy(original.imagePublicId);
    }

    if (Object.keys(changes).length === 0)
      return res.status(400).json({ message: "No changes has been made" });

    const product = await Product.findByIdAndUpdate(id, changes, { new: true });

    res
      .status(201)
      .json({ success: true, message: `Product (${id}) updated`, product });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("modifyProduct controller error:", error);
  }
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  if (!id) return res.status(400).json({ message: "No product ID provided" });

  try {
    const product = await Product.findByIdAndDelete(id);
    if (!product)
      return res
        .status(404)
        .json({ message: "No product found with the provided ID" });

    await cloudinary.uploader.destroy(product.imagePublicId);

    res.status(200).json({ message: `Product (${id}) deleted` });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("deleteProduct controller error:", error);
  }
};

export const toggleIsFeatured = async (req, res) => {
  const { id } = req.params;
  if (!id) return res.status(400).json({ message: "No product ID provided" });

  try {
    const product = await Product.findById(id);
    if (!product)
      return res
        .status(404)
        .json({ message: "No product found with the provided ID" });

    product.isFeatured = !product.isFeatured;
    await product.save();

    res.status(200).json({
      success: true,
      message: `Product (${id}) set to ${
        product.isFeatured ? "featured" : "not featured"
      }`,
      product,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("toggleFeatured controller error:", error);
  }
};

export const toggleIsOffered = async (req, res) => {
  const { id } = req.params;
  if (!id) return res.status(400).json({ message: "No product ID provided" });

  try {
    const product = await Product.findById(id);
    if (!product)
      return res
        .status(404)
        .json({ message: "No product found with the provided ID" });

    product.isOffered = !product.isOffered;
    await product.save();

    res.status(200).json({
      success: true,
      message: `Product (${id}) set to ${
        product.isOffered ? "offered" : "not offered"
      }`,
      product,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("toggleIsOffered controller error:", error);
  }
};
