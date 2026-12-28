const mongoose = require("mongoose");

const ServiceDeptSchema = new mongoose.Schema(
  {
    ServiceDeptID: {
      type: Number,
      required: true,
      unique: true
    },

    ServiceDeptName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 250
    },

    CampusID: {
      type: Number,
      required: true
    },

    Description: {
      type: String,
      maxlength: 250,
      default: null
    },

    UserID: {
      type: Number,
      required: true
    },

    Created: {
      type: Date,
      required: true,
      default: Date.now
    },

    Modified: {
      type: Date,
      required: true,
      default: Date.now
    },

    CCEmailToCSV: {
      type: String,
      maxlength: 250,
      default: null
    },

    IsRequestTitleDisable: {
      type: Boolean,
      default: false
    }
  },
  {
    collection: "ServiceDept",
    timestamps: false
  }
);

module.exports = mongoose.model("ServiceDept", ServiceDeptSchema);
