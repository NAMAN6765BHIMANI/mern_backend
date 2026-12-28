const serviceTypeModel = require("../model/serviceType.model");

async function getall(){
  try{
     const data= await serviceTypeModel.find()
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
      const data=await serviceTypeModel.findOne({ServiceTypeID:id});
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
  ServiceTypeID,
  ServiceTypeName,
  Description,
  Sequence,
  UserID,
  Created,
  Modified,
  IsForStaff,
  IsForStudent
} = formData;

    
const newStatus=await  serviceTypeModel.create(
 {
ServiceTypeID,
  ServiceTypeName,
  Description,
  Sequence,
  UserID,
  Created,
  Modified,
  IsForStaff,
  IsForStudent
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
   const data=await  serviceTypeModel.findOneAndUpdate({ServiceTypeID:id},formData)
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
    const data=await serviceTypeModel.deleteOne({ServiceTypeID:id})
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