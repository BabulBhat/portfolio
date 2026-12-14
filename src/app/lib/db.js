//require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
//export let connectToMongo = "mongodb+srv://bhatbabulnaity_db_user:KLOpMMEqTBXy3Z4S@cluster0.tkcnoyp.mongodb.net/portfolio?retryWrites=true&w=majority";

// import mongoose from "mongoose";

// export let connectToMongo = process.env.MONGODB_URI;

import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is missing in environment variables");
}

const connectToMongo = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      return mongoose.connection;
    }

    return await mongoose.connect(MONGODB_URI);
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
    throw error;
  }
};

export default connectToMongo;