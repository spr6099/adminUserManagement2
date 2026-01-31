import User from "../models/userModels.js";

export const getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: "user" });
    return res.status(200).json({
      users,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error" });
  }
};
export const changeStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    user.approved = !user.approved;

    await user.save();
    return res.status(200).json({
      message: "User approved successfully",
      user,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error" });
  }
};
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("object",id)
    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    return res.status(200).json({
      message: "User deleted successfully",
      user,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error" });
  }
};
