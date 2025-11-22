import Product from "../models/product.model.js";

export const validateCart = async (req, res, next) => {
  const { cartItems } = req.body;

  if (!Array.isArray(cartItems) || cartItems.length === 0)
    return res.status(400).json({ message: "Invalid cart list" });

  try {
    for (const ci of cartItems) {
      if (!ci.productId || !ci.quantity)
        return res.status(400).json({ message: "Invalid cart item" });

      const product = await Product.findById(ci.productId);
      if (!product)
        return res.status(404).json({
          message: "Product not found. Please refresh the page and try again.",
        });

      if (product.stockLevel < ci.quantity)
        return res.status(400).json({
          message:
            "Product stock level exceeded. Please refresh the page and try again.",
        });

      if (+ci.price !== +product.price)
        return res.status(400).json({
          message:
            "Product price has changed. Please refresh the page and try again.",
        });
    }

    return next();
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("validateCart middleware error:", error);
  }
};
