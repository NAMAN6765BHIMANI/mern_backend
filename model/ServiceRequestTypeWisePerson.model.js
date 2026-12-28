const mongoose = require("mongoose");
const ServiceRequestTypeWisePersonSchema = new mongoose.Schema({
  ServiceRequestTypeWisePersonID: { type: Number, required: true, unique: true },
  ServiceRequestTypeID: { type: Number, required: true },
  StaffID: { type: Number, required: true },
  FromDate: { type: Date, required: true },
  ToDate: { type: Date, default: null },
  Description: { type: String, maxlength: 250, default: null },
  UserID: { type: Number, required: true },
  Created: { type: Date, default: Date.now },
  Modified: { type: Date, default: Date.now }
}, { collection: "ServiceRequestTypeWisePerson" });

module.exports = mongoose.model(
  "ServiceRequestTypeWisePerson",
  ServiceRequestTypeWisePersonSchema
);
