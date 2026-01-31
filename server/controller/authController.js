import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { findUserBymail } from "../helper/helper.js";
import User from "../models/userModels.js";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(email, password);
    if (!email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }
    const user = await findUserBymail(email);

    if (!user) {
      return res.status(400).json({ message: "invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "invalid email or password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "7d" },
    );

    // const { password: _, ...userData } = user._doc;
    const { password: _, ...userData } = user.toObject();

    return res
      .status(200)
      .json({ message: "seccesfully login", token, user: userData });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error" });
  }
};

export const Register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log(name,email,password)
    if (!email || !password || !name) {
      return res.status(400).json({ message: "All fields required" });
    }
    const existingUser = await findUserBymail(email);

    if (existingUser) {
      return res.status(400).json({ message: "User already exist" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({ name, email, password: hashedPassword });

    // const { password: _, ...userData } = user._doc;
    const { password: _, ...userData } = user.toObject();

    return res
      .status(201)
      .json({ message: "user created succesfully", user: userData });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error" });
  }
};
