import User from "../models/userModels.js";

export const findUserBymail = async (email) => {
  try {
    return await User.findOne({ email }).select("+password");
  } catch (error) {
    throw new Error("Error finding user by email");
  }
};
