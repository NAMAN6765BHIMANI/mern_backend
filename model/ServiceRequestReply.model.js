const mongoose = require("mongoose");

const ServiceRequestReplySchema = new mongoose.Schema({
  ServiceRequestReplyID: { type: Number, required: true, unique: true },
  ServiceRequestID: { type: Number, required: true },
  StaffID: { type: Number, default: null },

  ServiceRequestReplyDateTime: { type: Date, required: true },
  ServiceRequestReplyDescription: { type: String, required: true, maxlength: 250 },

  AttachmentPath: { type: String, maxlength: 250, default: null },

  ServiceRequestStatusID: { type: Number, required: true },
  ServiceRequestStatusDateTime: { type: Date, required: true },
  ServiceRequestStatusByUserID: { type: Number, required: true },
  ServiceRequestStatusDescription: { type: String, maxlength: 250, default: null },

  Description: { type: String, maxlength: 250, default: null },

  UserID: { type: Number, required: true },
  Created: { type: Date, default: Date.now },
  Modified: { type: Date, default: Date.now },

  AttachmentFileOriginalName: { type: String, maxlength: 250, default: null },
  ServiceRequestTypeID: { type: Number, default: null },
  StudentID: { type: Number, default: null }
}, { collection: "ServiceRequestReply" });

module.exports = mongoose.model(
  "ServiceRequestReply",
  ServiceRequestReplySchema
);
