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

export const addToCart = async (req, res) => {
  const user = req.user;
  const { id } = req.params;
  if (!id) return res.status(400).json({ message: "No product ID provided" });

  try {
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const cartItem = user.cartItems.find(
      (ci) => ci.productId.toString() === id
    );

    if (cartItem) {
      cartItem.quantity += 1;
    } else {
      cartItem = { productId: id, quantity: 1 };
      user.cartItems.push(cartItem);
    }

    await user.save();

    res
      .status(200)
      .json({ success: true, message: "Product added to cart", cartItem });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("addToCart controller error:", error);
  }
};

export const removeFromCart = async (req, res) => {
  const user = req.user;
  const { id } = req.params;
  if (!id) return res.status(400).json({ message: "No product ID provided" });

  try {
    const cartItem = user.cartItems.find(
      (ci) => ci.productId.toString() === id
    );
    if (!cartItem)
      return res.status(404).json({ message: "Cart item not found" });

    if (cartItem.quantity - 1 === 0) {
      user.cartItems = user.cartItems.filter(
        (ci) => ci.productId.toString() !== id
      );
    } else {
      cartItem.quantity -= 1;
    }

    await user.save();

    res.status(200).json({ success: true, cartItem: cartItem || null });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("removeFromCart controller error:", error);
  }
};

export const updateQuantity = async (req, res) => {
  const user = req.user;
  const { id } = req.params;
  const { quantity } = req.body;

  if (!id) return res.status(400).json({ message: "No product ID provided" });
  if (quantity === undefined || quantity === null)
    return res.status(400).json({ message: "No new quantity provided" });

  const newQuantity = Number(quantity);
  if (newQuantity < 0 || isNaN(newQuantity))
    return res.status(400).json({ message: "Invalid new quantity provided" });

  try {
    const cartItem = user.cartItems.find(
      (ci) => ci.productId.toString() === id
    );
    if (!cartItem)
      return res.status(404).json({ message: "Cart item not found" });

    const product = await Product.findById(id).select("stockLevel");
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (newQuantity > product.stockLevel)
      return res.status(400).json({ message: "Cannot exceed product stock" });

    if (newQuantity === 0) {
      user.cartItems = user.cartItems.filter(
        (ci) => ci.productId.toString() !== id
      );
    } else {
      cartItem.quantity = newQuantity;
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: "Updated cart item's quantity",
      cartItem: newQuantity === 0 ? null : cartItem,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("updateQuantity controller error:", error);
  }
};

export const clearCart = async (req, res) => {
  const user = req.user;

  try {
    user.cartItems = [];
    await user.save();

    res
      .status(200)
      .json({ success: true, message: "Cart cleared", cartItems: [] });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("clearCart controller error:", error);
  }
};
