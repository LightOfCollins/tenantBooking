import mongoose, { mongo } from "mongoose";
import { timeStamp } from "node:console";
import { lowercase, trim } from "zod";
import { required } from "zod/mini";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
});

const user = mongoose.model("User", userSchema);
export default user