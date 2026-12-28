const mongoose = require("mongoose");

const RequestSchema = new mongoose.Schema(
  {
    subject: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      default: "IT Support",
    },
    priority: {
      type: String,
      default: "Medium",
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    requestedBy: {
      type: String,
      default: "Requester",
    },
    requestedByUserName: {
      type: String,
      default: "",
      index: true,
    },
    assignedTechnician: {
      type: String,
      default: "",
    },
    hodRemark: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["pending", "approved", "in_progress", "resolved", "rejected"],
      default: "pending",
    },
    techMessage: {
      type: String,
      default: "",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { collection: "Request" }
);

module.exports = mongoose.model("Request", RequestSchema);
