const express=require("express");
const { getall, getbyId, insert, deletebyid, update } = require("../service/serviceDeptPerson.service");
const { login } = require("../service/serviceReqTypeWisePerson.service");
const { authMiddlwar } = require("../Middelware/auth");

const serdeptperson=express.Router();

serdeptperson.use(authMiddlwar)
//getAll
serdeptperson.get('/',async(req,res)=>{
    const data=await getall();
    res.send(data)
})
//getbyID
serdeptperson.get('/:id',async(req,res)=>{
    const data=await getbyId(req.params.id);
    res.send(data)
})
//post
serdeptperson.post('/',async(req,res)=>{
    const data=await insert(req.body);
    res.send(data)
})
serdeptperson.post('/login',async(req,res)=>{
    const data=await login(req.body);
    res.send(data)
})
//delete
serdeptperson.delete('/:id',async(req,res)=>{
   const data=await deletebyid(req.params.id);
   res.send(data);
})
//update
serdeptperson.patch('/:id',async(req,res)=>{
    const data=await update(req.body,req.params.id);
    res.send(data)
})

module.exports=serdeptperson;
