import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`Successful database connection: ${conn.connection.name}`);
  } catch (error) {
    console.error("Error connecting to database:", error.message);
  }
};

export default connectDB;
