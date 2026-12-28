const mongoose=require("mongoose");

const ServiceTypeSchema = new mongoose.Schema({
  ServiceTypeID: { type: Number, required: true, unique: true },
  ServiceTypeName: { type: String, required: true, maxlength: 250, trim: true },
  Description: { type: String, maxlength: 250, default: null },
  Sequence: { type: Number, default: null },
  UserID: { type: Number, required: true },
  Created: { type: Date, default: Date.now },
  Modified: { type: Date, default: Date.now },
  IsForStaff: { type: Boolean, default: false },
  IsForStudent: { type: Boolean, default: false }
}, { collection: "ServiceType" });

module.exports = mongoose.model("ServiceType", ServiceTypeSchema);
