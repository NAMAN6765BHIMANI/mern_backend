const mongoose = require("mongoose");

const MasterRecordSchema = new mongoose.Schema(
  {
    masterType: {
      type: String,
      required: true,
      index: true,
    },
    name: {
      type: String,
      default: "",
      trim: true,
    },
    code: {
      type: String,
      default: "",
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    category: {
      type: String,
      default: "",
      trim: true,
    },
    department: {
      type: String,
      default: "",
      trim: true,
    },
    priority: {
      type: String,
      default: "",
      trim: true,
    },
    sla: {
      type: String,
      default: "",
      trim: true,
    },
    ext: {
      type: String,
      default: "",
      trim: true,
    },
    person: {
      type: String,
      default: "",
      trim: true,
    },
    role: {
      type: String,
      default: "",
      trim: true,
    },
    level: {
      type: String,
      default: "Level 1",
      trim: true,
    },
    zone: {
      type: String,
      default: "",
      trim: true,
    },
    status: {
      type: String,
      default: "Active",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { collection: "MasterRecords" }
);

module.exports = mongoose.model("MasterRecord", MasterRecordSchema);
