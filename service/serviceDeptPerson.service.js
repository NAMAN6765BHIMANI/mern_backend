const serviceDeptPersonModel = require("../model/serviceDeptPerson.model");

async function getall(){
  try{
     const data= await serviceDeptPersonModel.find()
     return {
      error:false,
      data
     }
  }catch(err){
    console.log(err);
    return{
      error:true,  
    }
  }  
}
async function getbyId(id){
    try{
      const data=await serviceDeptPersonModel.findOne({ServiceDeptPersonID:id});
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
  ServiceDeptPersonID,
  ServiceDeptID,
  StaffID,
  FromDate,
  ToDate,
  Description,
  UserID,
  IsHODStaff
} = formData;

    
const newStatus=await  serviceDeptPersonModel.create(
 {
 ServiceDeptPersonID,
  ServiceDeptID,
  StaffID,
  FromDate,
  ToDate,
  Description,
  UserID,
  IsHODStaff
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
   const data=await  serviceDeptPersonModel.findOneAndUpdate({ServiceDeptPersonID:id},formData)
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
    const data=await serviceDeptPersonModel.deleteOne({ServiceDeptPersonID:id})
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