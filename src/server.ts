import connectDb from "../config/db.ts";
import app from "./app.ts";
import dotenv from "dotenv";

const PORT = process.env.PORT || 8000;

const startServer = async () => {
  try {
    await connectDb();
    app.listen(PORT, () => {
      console.log(`Server is running at PORT ${PORT}`);
    });
  } catch (error) {
    console.log(`Error occurred: `, error);
    process.exit(1);
  }
};

startServer();
