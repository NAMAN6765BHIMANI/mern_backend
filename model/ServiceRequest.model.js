const mongoose = require("mongoose");

const ServiceRequestSchema = new mongoose.Schema({
  ServiceRequestID: { type: Number, required: true, unique: true },
  ServiceRequestNo: { type: String, required: true, maxlength: 500 },
  ServiceRequestDateTime: { type: Date, required: true },

  StaffID: { type: Number, default: null },
  ServiceRequestTypeID: { type: Number, required: true },

  ServiceRequestTitle: { type: String, required: true, maxlength: 250 },
  ServiceRequestDescription: { type: String, required: true, maxlength: 2000 },

  AttachmentPath: { type: String, maxlength: 250, default: null },

  ServiceRequestStatusID: { type: Number, required: true },
  ServiceRequestStatusDateTime: { type: Date, default: null },
  ServiceRequestStatusByUserID: { type: Number, default: null },
  ServiceRequestStatusDescription: { type: String, maxlength: 500, default: null },

  ApprovalStatus: { type: String, maxlength: 50, default: null },
  ApprovalStatusDateTime: { type: Date, default: null },
  ApprovalStatusByUserID: { type: Number, default: null },
  ApprovalStatusDescription: { type: String, maxlength: 250, default: null },

  AssignedToUserID: { type: Number, default: null },
  AssignedDateTime: { type: Date, default: null },
  AssignedByUserID: { type: Number, default: null },
  AssignedDescription: { type: String, maxlength: 250, default: null },

  Description: { type: String, maxlength: 2000, default: null },

  UserID: { type: Number, required: true },
  Created: { type: Date, default: Date.now },
  Modified: { type: Date, default: Date.now },

  AttachmentFileOriginalName: { type: String, maxlength: 250, default: null },

  ResourceID: { type: Number, default: null },
  PriorityLevel: { type: String, maxlength: 50, default: null },
  OnBehalfOfStaffID: { type: Number, default: null },
  StudentID: { type: Number, default: null },

  AttachmentPath2: { type: String, maxlength: 250, default: null },
  AttachmentPath3: { type: String, maxlength: 250, default: null },
  AttachmentPath4: { type: String, maxlength: 250, default: null },
  AttachmentPath5: { type: String, maxlength: 250, default: null }
}, { collection: "ServiceRequest" });

module.exports = mongoose.model("ServiceRequest", ServiceRequestSchema);
