import { type Request, type Response } from "express";
import hashing from "../utils/passwordHash.ts";
import User from "../models/User.model.ts";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email format"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const register = async (req: Request, res: Response) => {
  const parsedData = registerSchema.safeParse(req.body);
  if (!parsedData.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsedData.error.flatten().fieldErrors,
    });
  }

  const { name, email, password } = parsedData.data;
  if (!name || !password) {
    return res.status(400).json({
      success: false,
      message: "name and password are required",
    });
  }
  const normalizedEmail = email.toLowerCase().trim();
  if (email) {
    const existingEmail = await User.findOne({ email: normalizedEmail });

    if (existingEmail) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered",
      });
    }
  }
  const hashedPassword = await hashing.hashPassword(password);
  const newUser = await User.create({
    name,
    email: normalizedEmail,
    password: hashedPassword,
  });

  res.status(201).json({
    success: true,
    message: "Registration Completed",
    data: {
      name: newUser.name,
      email: newUser.email,
    },
  });
};

export default { register };
