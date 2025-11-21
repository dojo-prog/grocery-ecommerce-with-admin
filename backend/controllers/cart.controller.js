import Product from "../models/product.model.js";

export const getUserCartItems = async (req, res) => {
  const user = req.user;

  const cart = user.cartItems;
  const productIds = cart.map((ci) => ci.productId);

  try {
    const products = await Product.find({
      _id: { $in: productIds },
      isOffered: true,
    }).lean();

    const productsMap = new Map(products.map((p) => [p._id.toString(), p]));

    const validCartItems = cart.filter((ci) =>
      productsMap.has(ci.productId.toString())
    );

    if (validCartItems.length !== cart.length) {
      user.cartItems = validCartItems;
      await user.save();
    }

    const cartItems = validCartItems.map((ci) => ({
      ...productsMap.get(ci.productId.toString()),
      quantity: ci.quantity,
    }));

    res.status(200).json({ success: true, cartItems });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("getUserCartItems controller error:", error);
  }
};
