const ServiceRequestModel = require("../model/ServiceRequest.model");

async function getall(){
  try{
     const data= await ServiceRequestModel.find()
     return {
      error:false,
      data
     }
  }catch(err){
    console.log(err);
    return{
      erro:true,  
    }
  }  
}
async function getbyId(id){
    try{
      const data=await ServiceRequestModel.findOne({ServiceRequestID:id});
      return{
        error:false,
        data,
        massage:"data retrive"
      }
    }
    catch(err){
      return{
        error:true,
        message:"some error occured"
      }
    }
}


async function insert(formData){
  try{
 const {
  ServiceRequestID,
  ServiceRequestNo,
  ServiceRequestDateTime,
  StaffID,
  ServiceRequestTypeID,
  ServiceRequestTitle,
  ServiceRequestDescription,
  AttachmentPath,
  ServiceRequestStatusID,
  ServiceRequestStatusDateTime,
  ServiceRequestStatusByUserID,
  ServiceRequestStatusDescription,
  ApprovalStatus,
  ApprovalStatusDateTime,
  ApprovalStatusByUserID,
  ApprovalStatusDescription,
  AssignedToUserID,
  AssignedDateTime,
  AssignedByUserID,
  AssignedDescription,
  Description,
  UserID,
  Created,
  Modified,
  AttachmentFileOriginalName,
  ResourceID,
  PriorityLevel,
  OnBehalfOfStaffID,
  StudentID,
  AttachmentPath2,
  AttachmentPath3,
  AttachmentPath4,
  AttachmentPath5
} = formData;

    
const newStatus=await  ServiceRequestModel.create(
 {
 ServiceRequestID,
  ServiceRequestNo,
  ServiceRequestDateTime,
  StaffID,
  ServiceRequestTypeID,
  ServiceRequestTitle,
  ServiceRequestDescription,
  AttachmentPath,
  ServiceRequestStatusID,
  ServiceRequestStatusDateTime,
  ServiceRequestStatusByUserID,
  ServiceRequestStatusDescription,
  ApprovalStatus,
  ApprovalStatusDateTime,
  ApprovalStatusByUserID,
  ApprovalStatusDescription,
  AssignedToUserID,
  AssignedDateTime,
  AssignedByUserID,
  AssignedDescription,
  Description,
  UserID,
  Created,
  Modified,
  AttachmentFileOriginalName,
  ResourceID,
  PriorityLevel,
  OnBehalfOfStaffID,
  StudentID,
  AttachmentPath2,
  AttachmentPath3,
  AttachmentPath4,
  AttachmentPath5
 }
);
 return {
  message:"inserted success!",
  error:false
 }
  }
  catch(err){
    console.log(err);
   return{
    massege:"error occured"
   }
  }
}
async function update(formData,id){
  try{
   const data=await  ServiceRequestModel.findOneAndUpdate({ServiceRequestID:id},formData)
   return{
    error:false,
    message:"data updated"
   }
  }catch(err){
    console.log(err)
    return{
      error:true,
      err

    }
  }
}
async function login(formData){
  const data=await LoginModel.findOne({userName:formData.userName})
   if(data){
    if(data.Password===formData.Password){
      var token=jwt.sign(data.toObject(),"shhh")
    return {
      data:token,
      error:false
    }
  }
  else{
     return{
      error:true,
      message:"username/password invalid"
    }
  }
}
  else{
    return{
      error:true,
      message:"username/password invalid"
    }
  }
}
async function deletebyid(id){
  try{
    const data=await ServiceRequestModel.deleteOne({ServiceRequestID:id})
    return{
      message:"delete success!",
    }
  }catch(err){
    console.log(err);
    console.log("hello"+id);
      return{
      massege:"err occured"
      }
    }
}

module.exports={getall,getbyId,insert,update,deletebyid,login}