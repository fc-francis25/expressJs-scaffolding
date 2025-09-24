import mongoose from "mongoose";
import dotenv from "dotenv";
import Advertising from "../models/Advertising";
import Analytics from "../models/Analytics";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "";

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    await Advertising.deleteOne({});
    await Analytics.deleteOne({});

    await Advertising.insertMany([
      { name: "Facebook Ads", budget: 5000 },
      { name: "Google Ads", budget: 8000 }
    ]);

    await Analytics.insertMany([
      { metric: "clicks", value: 120 },
      { metric: "impressions", value: 3400 }
    ]);

    console.log("✅ Sample data inserted!");
    mongoose.connection.close();
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seed();
