import mongoose from "mongoose";
import envConfig from "./envconfig.js"; 

const db = async () => {
  try {
    await mongoose.connect(envConfig.MONGODB_URL);
    console.log("DATABASE CONNECTED...");
  } catch (error) {
    console.log("DB Connection Error: ", error.message);
  }
};

export default db;

// mongoose.connect no use karine , hamane cluster ko application se connect kiya hai 