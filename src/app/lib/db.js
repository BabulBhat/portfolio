//require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
//export let connectToMongo = "mongodb+srv://bhatbabulnaity_db_user:KLOpMMEqTBXy3Z4S@cluster0.tkcnoyp.mongodb.net/portfolio?retryWrites=true&w=majority";

// import mongoose from "mongoose";

// export let connectToMongo = process.env.MONGODB_URI;


import mongoose from "mongoose";

const connectToMongo = async () => {
  const MONGODB_URI = process.env.MONGOURL;

  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is missing");
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  await mongoose.connect(MONGODB_URI);

  console.log("MongoDB Connected");

  return mongoose.connection;
};

export { connectToMongo };
