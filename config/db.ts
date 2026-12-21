import mongoose from "mongoose";
const MONGO_URI = process.env.MONGO_URI;

const connectDb = async () => {
  try {
    if (MONGO_URI) {
      await mongoose.connect(MONGO_URI);
      console.log("Successful Db connection...");
    } else {
      throw new Error("MONGO_URI not found");
    }
  } catch (error) {
    console.error("Connection error: ", error);
    process.exit(1);
  }
};

export default connectDb;
