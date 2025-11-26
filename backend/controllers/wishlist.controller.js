import Product from "../models/product.model.js";

export const getUserWishlistItems = async (req, res) => {
  const user = req.user;

  try {
    const wishlistItems = await Product.find({
      _id: { $in: user.wishlistItems },
    });

    res.status(200).json({ success: true, wishlistItems });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getUserWishlistItems controller error:", error);
  }
};

export const addToWishlist = async (req, res) => {
  const user = req.user;
  const { productId } = req.params;

  if (!productId)
    return res.status(400).json({ message: "No product ID provided" });

  try {
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (user.wishlistItems.includes(productId))
      return res
        .status(400)
        .json({ message: "Product is already in your wishlist" });

    user.wishlistItems.push(productId);
    await user.save();

    return res
      .status(200)
      .json({ success: true, message: "Product added to wishlist", product });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("addToWishlist controller error:", error);
  }
};

export const removeFromWishlist = async (req, res) => {
  const user = req.user;
  const { productId } = req.params;

  if (!productId)
    return res.status(400).json({ message: "No product ID provided" });

  try {
    user.wishlistItems = user.wishlistItems.filter(
      (wi) => wi.toString() !== productId
    );
    await user.save();

    return res
      .status(200)
      .json({ success: true, message: "Product removed from wishlist" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("removeFromWishlist controller error:", error);
  }
};
