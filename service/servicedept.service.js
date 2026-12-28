const servicedept = require("../model/servicedept");


async function getall(){
  try{
     const data= await servicedept.find()
     return {
      error:false,
      data
     }
  }catch(err){
    return{
      erro:true,  
    }
  }  
}
async function getbyId(id){
    try{
      const data=await servicedept.findOne({ServiceDeptID:id});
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
  ServiceDeptID,
  ServiceDeptName,
  CampusID,
  Description,
  UserID,
  Created,
  Modified,
  CCEmailToCSV,
  IsRequestTitleDisable
   } = formData;
    
    
const newStatus=await  servicedept.create(
 {
ServiceDeptID,
  ServiceDeptName,
  CampusID,
  Description,
  UserID,
  Created,
  Modified,
  CCEmailToCSV,
  IsRequestTitleDisable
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
      token:true,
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
async function update(formData,id){
  try{
   const data=await  servicedept.findOneAndUpdate({ServiceDeptID:id},formData);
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
    const data=await servicedept.deleteOne({ServiceDeptID:id})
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