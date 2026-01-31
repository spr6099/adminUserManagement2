import User from "./models/userModels.js";
import bcrypt from "bcryptjs";

export const seedAdmin = async () => {
  try {
    const adminExists = await User.findOne({ role: "admin" });

    if (adminExists) {
      console.log("Admin already exists");
      return;
    }
    const hashedPassword = await bcrypt.hash("123456", 10);
    await User.create(
      {
        name: "admin",
        email: "admin@gmail.com",
        password: hashedPassword,
        role: "admin",
        approved: true,
      },
      {
        name: "user",
        email: "user@gmail.com",
        password: hashedPassword,
        role: "user",
        approved: true,
      },
    );
    console.log("admin iscreated");
  } catch (error) {
    console.error(error);
  }
};
