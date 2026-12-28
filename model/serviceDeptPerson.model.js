const mongoose = require("mongoose");

const ServiceDeptPersonSchema = new mongoose.Schema(
  {
    ServiceDeptPersonID: {
      type: Number,
      required: true,
      unique: true
    },

    ServiceDeptID: {
      type: Number,
      required: true
    },

    StaffID: {
      type: Number,
      required: true
    },

    FromDate: {
      type: Date,
      required: true
    },

    ToDate: {
      type: Date,
      default: null
    },

    Description: {
      type: String,
      maxlength: 250,
      default: null,
      trim: true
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

    IsHODStaff: {
      type: Boolean,
      default: false
    }
  },
  {
    collection: "ServiceDeptPerson",
    timestamps: false
  }
);

module.exports = mongoose.model(
  "ServiceDeptPerson",
  ServiceDeptPersonSchema
);
