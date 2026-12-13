import mongoose from "mongoose";
import "dotenv/config";

const connectDB = async () => {
  const DB_URL = process.env.MONGO_URL;
  if (!DB_URL) {
    throw new Error("connection failed");
  }
  await mongoose.connect(DB_URL);
  console.log("DB connected");
}

export default connectDB;
 