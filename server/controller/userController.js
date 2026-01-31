import User from "../models/userModels.js";
import Profile from "../models/profileModel.js";

export const getProfile = async (req, res) => {
  try {
    const { id } = req.user;
    if (!id) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const profile = await Profile.findOne({ user: id }).populate("user");

    if (!profile) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ profile });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error" });
  }
};

export const addOrUpdateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { phone, city, state, country, pincode } = req.body;
console.log( phone, city, state, country, pincode)
    const profile = await Profile.findOneAndUpdate(
      { user: userId },
      { user: userId, phone, city, state, country, pincode },
      { new: true, upsert: true, runValidators: true },
    );
    console.log(profile);
    return res.status(200).json({
      message: "Profile saved successfully",
      profile,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error" });
  }
};


