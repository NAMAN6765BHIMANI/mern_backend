const mongoose = require("mongoose");

const ServiceRequestTypeSchema = new mongoose.Schema({
  ServiceRequestTypeID: { type: Number, required: true, unique: true },
  ServiceTypeID: { type: Number, required: true },
  ServiceDeptID: { type: Number, required: true },
  ServiceRequestTypeName: { type: String, required: true, maxlength: 250 },
  Description: { type: String, maxlength: 250, default: null },
  Sequence: { type: Number, default: null },
  UserID: { type: Number, required: true },
  Created: { type: Date, default: Date.now },
  Modified: { type: Date, default: Date.now },

  RequestTotal: { type: Number, required: true },
  RequestPending: { type: Number, required: true },
  RequestClosed: { type: Number, required: true },
  RequestCancelled: { type: Number, required: true },

  IsVisibleResource: { type: Boolean, default: false },
  DefaultPriorityLevel: { type: String, maxlength: 50, default: null },
  ReminderDaysAfterAssignment: { type: Number, default: null },
  IsMandatoryResource: { type: Boolean, default: false }
}, { collection: "ServiceRequestType" });

module.exports = mongoose.model("ServiceRequestType", ServiceRequestTypeSchema);
