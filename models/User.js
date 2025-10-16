import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  avatar: { type: String },
  bio: { type: String },
}, { timestamps: true });

export default mongoose.model("User", userSchema);
