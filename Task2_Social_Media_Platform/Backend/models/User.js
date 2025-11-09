const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profilePic: { type: String, default: "https://via.placeholder.com/150?text=User" },
  bio: { type: String, default: "Hey there! I’m using TechConnect 😄" }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
