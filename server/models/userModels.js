import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
      index: true,
    },
    approved: { type: Boolean, default: false },
    password: { type: String, required: true, select: false },
  },
  { timestamps: true },
);

userSchema.index({ approved: 1, createdAt: -1 });

const User = mongoose.models.User || mongoose.model("User", userSchema);
export default User;
