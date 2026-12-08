const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error("Set MONGO_URI before starting the backend.");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected...");
  } catch (err) {
    console.error(`MongoDB connection failed (${err.name}).`);
    process.exit(1);
  }
};

module.exports = connectDB;
