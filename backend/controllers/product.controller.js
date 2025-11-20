import Product from "../models/product.model.js";
import Order from "../models/order.model.js";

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
  const { id } = req.param;
  if (!id) return res.status(400).json({ message: "No product ID provided" });

  try {
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    res.status(200).json({ success: true, product });
  } catch (error) {}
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

export const getTopSellers = async (req, res) => {
  try {
    const products = await Product.aggregate([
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

    let tally = [];

    for (const ro of recentOrders) {
      for (const p of ro.products) {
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

    tally = tally.sort((a, b) => b.quantity - a.quantity);
    const topThree = tally.slice(0, 3);

    const ids = topThree.map((t) => t.id);

    const products = await Product.find({ _id: { $in: ids } });
    const orderedProducts = ids.map((i) =>
      products.find((p) => p._id.toString() === i.id.toString())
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
      { $sort: { createdAt: -1 } },
      { $limit: 3 },
    ]);

    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getRecentlyAdded controller error:", error);
  }
};
