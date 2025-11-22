import Category from "../models/category.model.js";
import cloudinary from "../lib/cloudinary.js";
import { categories } from "../assets/data.js";
import path from "path";
import mongoose from "mongoose";

const clearCategories = async () => {
  try {
    const existingCategories = await Category.find({});

    if (existingCategories) {
      for (const ec of existingCategories) {
        await cloudinary.uploader.destroy(ec.imagePublicId);
      }
    }

    const collections = await Category.db.db.listCollections().toArray();
    const collectionNames = collections.map((c) => c.name);

    if (collectionNames.includes("categories")) {
      await Category.collection.drop();
    }

    console.log("✅ Categories cleared");
  } catch (error) {
    throw error;
  }
};

const seedCategories = async () => {
  try {
    console.log("💥 Clearing categories");
    await clearCategories();

    console.log("💥 Seeding categories...");
    for (const c of categories) {
      const filePath = path.resolve(`${c.image}`);
      const cloudinaryResponse = await cloudinary.uploader.upload(filePath, {
        folder: "grocery-website/categories",
      });

      const imageUrl = cloudinaryResponse.secure_url || "";
      const imagePublicId = cloudinaryResponse.secure_url || "";

      await Category.create({
        name: c.name,
        title: c.title,
        color: c.bgColor,
        imageUrl,
        imagePublicId,
      });
    }

    console.log("🌱 Seeded categories");
  } catch (error) {
    throw error;
  }
};

(async () => {
  try {
    console.log("🛜 Connecting to MongoDB...");
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ Connected to MongoDB: ${conn.connection.name}`);

    await seedCategories();

    await mongoose.disconnect();
    console.log(`🛜 Disconnected  from MongoDB: ${conn.connection.name}`);
  } catch (error) {
    console.error("❌ Error running seed:", error);
    process.exit(1);
  }
})();
