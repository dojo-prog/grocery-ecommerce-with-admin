import stripe from "../lib/stripe.js";
import Coupon from "../models/coupon.model.js";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";

export const createCheckoutSession = async (req, res) => {
  const user = req.user;
  const { addressId, cartItems, couponCode } = req.body;

  try {
    // Calculate Total
    let totalAmount = cartItems.reduce(
      (sum, ci) => ci.price * ci.quantity + sum,
      0
    );

    // Define Line Items
    const lineItems = cartItems.map((ci) => {
      const amount = Math.round(ci.price * 100);

      return {
        price_data: {
          currency: "php",
          product_data: {
            name: ci.name,
            images: [ci.imageUrl],
          },
          unit_amount: amount,
        },
        quantity: ci.quantity,
        tax_rates: [process.env.STRIPE_TAX_RATE_ID],
      };
    });

    // Define Coupon
    let coupon = null;

    if (couponCode) {
      coupon = await Coupon.findOne({
        code: couponCode,
        userId: user._id,
        isActive: true,
      });

      if (!coupon) return res.status(400).json({ message: "Coupon not found" });

      totalAmount -= Math.round(
        totalAmount * (coupon.discountPercentage / 100)
      );
    }

    // Create Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${process.env.CLIENT_URL}/purchase-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/purchase-cancel`,
      discounts: coupon
        ? [{ coupon: await createStripeCoupon(coupon.discountPercentage) }]
        : [],
      metadata: {
        userId: user._id.toString(),
        couponCode: couponCode ?? "",
        items: JSON.stringify(
          cartItems.map((ci) => ({
            productId: ci._id,
            name: ci.name,
            price: ci.price,
            quantity: ci.quantity,
          }))
        ),
        addressId,
      },
    });

    // Generate Coupon
    if (totalAmount >= 500 && totalAmount < 1000)
      await generateNewCoupon(user.id, 5);
    if (totalAmount >= 1000) await generateNewCoupon(user.id, 10);

    res.status(200).json({
      url: session.url,
      sessionId: session.id,
      totalAmount: totalAmount / 100,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("createCheckoutSession controller error:", error);
  }
};

export const checkoutSuccess = async (req, res) => {
  const { sessionId } = req.body;
  const user = req.user;

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (!session)
      return res
        .status(404)
        .json({ message: "Session not found with the provided ID" });

    if (session.payment_status !== "paid")
      return res.status(400).json({ message: "Checkout session is unpaid" });

    let coupon = null;

    if (session.metadata.couponCode) {
      coupon = await Coupon.findOneAndUpdate(
        {
          code: session.metadata.couponCode,
          userId: session.metadata.userId,
        },
        { isActive: false }
      );
    }

    let items = JSON.parse(session.metadata.items);

    for (const ci of items) {
      const product = await Product.findById(ci.productId);
      await Product.findByIdAndUpdate(ci.productId, {
        stockLevel: product?.stockLevel - ci.quantity,
        soldCount: product?.soldCount + ci.quantity,
      });
      ci.imageUrl = product?.imageUrl || "";
    }

    const baseTotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const address = user.addresses.find(
      (a) => a._id.toString() === session.metadata.addressId
    );
    const deliveryAddress = `${address.streetAdd}, ${address.barangay}, ${address.city}, ${address.province}, ${address.region}`;

    const newOrder = await Order.create({
      userId: user._id,
      customerName: `${user.fname} ${user.lname}`,
      deliveryAddress,
      products: items,
      baseTotal: baseTotal,
      couponDiscountPct: coupon ? coupon.discountPercentage : null,
      totalAmount: session.amount_total / 100,
      stripeSessionId: sessionId,
    });

    res.status(200).json({ success: true, order: newOrder });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.error("checkoutSuccess controller error:", error);
  }
};

// Helpers
const createStripeCoupon = async (discountPercentage) => {
  const coupon = await stripe.coupons.create({
    percent_off: discountPercentage,
    duration: "once",
  });

  return coupon.id;
};

const generateNewCoupon = async (userId, discountPercentage) => {
  await Coupon.create({
    userId,
    code: "GIFT" + Math.random().toString(36).substring(2, 8).toUpperCase(),
    discountPercentage,
    expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  });
};
