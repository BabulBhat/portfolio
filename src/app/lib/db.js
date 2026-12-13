//require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
//export let connectToMongo = "mongodb+srv://bhatbabulnaity_db_user:KLOpMMEqTBXy3Z4S@cluster0.tkcnoyp.mongodb.net/portfolio?retryWrites=true&w=majority";


// export let connectToMongo = process.env.MONGODB_URI;

import mongoose from "mongoose";

export const connectToMongo = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};
