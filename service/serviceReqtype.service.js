const serviceReqtypeModel = require("../model/serviceReqtype.model");

async function getall(){
  try{
     const data= await serviceReqtypeModel.find()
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
      const data=await serviceReqtypeModel.findOne({ServiceRequestTypeID:id});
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


async function insert(formData){
  try{
  const {
  ServiceRequestTypeID,
  ServiceTypeID,
  ServiceDeptID,
  ServiceRequestTypeName,
  Description,
  Sequence,
  UserID,
  Created,
  Modified,
  RequestTotal,
  RequestPending,
  RequestClosed,
  RequestCancelled,
  IsVisibleResource,
  DefaultPriorityLevel,
  ReminderDaysAfterAssignment,
  IsMandatoryResource
} = formData;

    
const newStatus=await  serviceReqtypeModel.create(
 {
ServiceRequestTypeID,
  ServiceTypeID,
  ServiceDeptID,
  ServiceRequestTypeName,
  Description,
  Sequence,
  UserID,
  Created,
  Modified,
  RequestTotal,
  RequestPending,
  RequestClosed,
  RequestCancelled,
  IsVisibleResource,
  DefaultPriorityLevel,
  ReminderDaysAfterAssignment,
  IsMandatoryResource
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
   const data=await  serviceReqtypeModel.findOneAndUpdate({ServiceRequestTypeID:id},formData)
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
    const data=await serviceReqtypeModel.deleteOne({ServiceRequestTypeID:id})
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