const mongoose = require("mongoose");

const LoginScheema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 100,
    },
    phone: {
      type: String,
      default: "",
      maxlength: 25,
    },
    department: {
      type: String,
      default: "IT Support",
      maxlength: 60,
    },
    role: {
      type: String,
      enum: ["Requester", "HOD", "Technician"],
      default: "Requester",
    },
    UserName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 40,
    },
    Password: {
      type: String,
      required: true,
      maxlength: 255,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { collection: "Login" }
);

module.exports = mongoose.model("Login", LoginScheema);
