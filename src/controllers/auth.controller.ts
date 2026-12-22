import express, { type Request, type Response } from "express";
import User from "../models/User.model.ts";

const register = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  if (!name || !password) {
    return res.status(400).json({
      success: false,
      message: "name and password are required",
    });
  }
  if (email) {
    const normalizedEmail = email.toLowerCase().trim();
    const existingEmail = await User.findOne({ email: normalizedEmail });

    if (existingEmail) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered",
      });
    }

    const newUser = await User.create({
      name,
      email: normalizedEmail,
    });
  }
};

export default { register };
