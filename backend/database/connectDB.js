import mongoose from "mongoose";

const DEFAULT_LOCAL_URI = "mongodb://127.0.0.1:27017/hospitalmanagement";


/**
 * Connects to MongoDB using MONGO_URI from the environment.
 * Falls back to a local MongoDB instance if MONGO_URI isn't set,
 * so the app is still runnable out of the box for local dev.
 */
const connectDB = async () => {
  const MONGO_URI = process.env.MONGO_URI || DEFAULT_LOCAL_URI;

  if (!process.env.MONGO_URI) {
    console.warn(
      "⚠️  MONGO_URI not set in .env — falling back to local MongoDB at " + MONGO_URI
    );
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

export default connectDB;
