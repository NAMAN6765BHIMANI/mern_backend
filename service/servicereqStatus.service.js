const express=require("express");
const serreqstatusModel = require("../model/serreqstatus.model");

async function getall(){
  try{
     const data= await serreqstatusModel.find()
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
async function getbyId(id){
    try{
      const data=await serreqstatusModel.findOne({ServiceRequestStatusID:id});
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
  const{ServiceRequestStatusID,
    ServiceRequestStatusName,
    ServiceRequestStatusSystemName,
    Sequence,
    Description,
    UserID,
    Created,
    ServiceRequestStatusCssClass,
    IsOpen,
    IsNoFurtherActionRequired,
    IsAllowedForTechnician}=formData
    
const newStatus=await  serreqstatusModel.create(
 {
ServiceRequestStatusID,
ServiceRequestStatusName,
ServiceRequestStatusSystemName,
Sequence,
Description,
UserID,
Created,
ServiceRequestStatusCssClass,
IsOpen,
IsNoFurtherActionRequired,
IsAllowedForTechnician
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
   const data=await  serreqstatusModel.findOneAndUpdate({ServiceRequestStatusID:id},formData)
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
async function deletebyid(id){
  try{
    const data=await serreqstatusModel.deleteOne({ServiceRequestStatusID:id})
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