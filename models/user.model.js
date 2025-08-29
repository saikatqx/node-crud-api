const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Username is required"],
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      select: false, // won't be returned unless explicitly selected
    },
    otp: {
      type: String, // keep as string to preserve leading zeros, e.g. "042381"
      required: false, // set true only when you actually need OTP
      maxlength: 10,
    },
    otpExpiresAt: {
      type: Date,
    },
  },
  { timestamps: true } // <-- plural
);

// Optional: ensure unique index is created
userSchema.index({ email: 1 }, { unique: true });

module.exports = mongoose.model("User", userSchema);
