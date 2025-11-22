import path from "path";
import Product from "../models/product.model.js";
import cloudinary from "../lib/cloudinary.js";
import { products } from "../assets/data.js";
import mongoose from "mongoose";

const clearProducts = async () => {
  try {
    console.log("💥 Clearing Products...");
    const products = await Product.find({});

    if (products && products.length > 0) {
      for (const p of products) {
        await cloudinary.uploader.destroy(p.imagePublicId);
      }
    }

    const collections = await Product.db.db.listCollections().toArray();
    const collectionNames = collections.map((c) => c.name);

    if (collectionNames.includes("products")) {
      await Product.collection.drop();
    }

    console.log("✅ Cleared Products");
  } catch (error) {
    throw error;
  }
};

const seedProducts = async () => {
  try {
    await clearProducts();

    console.log("💥 Seeding Products...");
    for (const p of products) {
      const filePath = path.resolve(p.image);
      const cloudinaryResponse = await cloudinary.uploader.upload(filePath, {
        folder: "grocery-website/products",
      });

      const imageUrl = cloudinaryResponse.secure_url || "";
      const imagePublicId = cloudinaryResponse.public_id || "";

      await Product.create({
        name: p.name,
        description: p.description,
        imageUrl,
        imagePublicId,
        categoryId: p.categoryId,
        price: p.price,
        stockLevel: p.stockLevel,
        soldCount: p.soldCount,
      });
    }

    console.log("🌱 Seeded Products");
  } catch (error) {}
};

(async () => {
  try {
    console.log("🛜 Connecting to MongoDB");
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ Connected to MongoDB: ${conn.connection.name}`);

    await seedProducts();

    await mongoose.disconnect();
    console.log(`✅ Disconnected MongoDB: ${conn.connection.name} `);
  } catch (error) {
    console.error("❌ Error running seed:", error);
    process.exit(1);
  }
})();
