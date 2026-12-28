const { login } = require("../service/serviceReqTypeWisePerson.service");
const { getall, getbyId, insert, deletebyid, update } = require("../service/serviceType.service");
const express=require("express");
const serviceType=express.Router();
const { authMiddlwar } = require("../Middelware/auth");

serviceType.use(authMiddlwar)
//getAll
serviceType.get('/',async(req,res)=>{
    const data=await getall();
    res.send(data)
})
//getbyID
serviceType.get('/:id',async(req,res)=>{
    const data=await getbyId(req.params.id);
    res.send(data)
})
//post
serviceType.post('/',async(req,res)=>{
    const data=await insert(req.body);
    res.send(data)
})
serviceType.post('/login',async(req,res)=>{
    const data=await login(req.body);
    res.send(data)
})
//delete
serviceType.delete('/:id',async(req,res)=>{
   const data=await deletebyid(req.params.id);
   res.send(data);
})
//update
serviceType.patch('/:id',async(req,res)=>{
    const data=await update(req.body,req.params.id);
    res.send(data)
})

module.exports=serviceType;