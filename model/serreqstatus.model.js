const mongoose=require("mongoose")

const serreqstSchemma=mongoose.Schema({

ServiceRequestStatusID:{
    type:Number,
    required:true
},

ServiceRequestStatusName: {
    type: String,
    required: true,
    maxlength: 250
  },

  ServiceRequestStatusSystemName: {
    type: String,
    required: true,
    maxlength: 100
  },

  Sequence: {
    type: Number,
    required: false
  },

  Description: {
    type: String,
    required: false,
    maxlength: 250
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

  ServiceRequestStatusCssClass: {
    type: String,
    maxlength: 250
  },

  IsOpen: {
    type: Boolean,
    default: false
  },

  IsNoFurtherActionRequired: {
    type: Boolean,
    default: false
  },

  IsAllowedForTechnician: {
    type: Boolean,
    default: false
  }
});

module.exports=mongoose.model('servicereqStatus',serreqstSchemma);