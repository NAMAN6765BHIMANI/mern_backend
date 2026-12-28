const { getall, getbyId, insert, deletebyid, update } = require("../service/serviceReqtype.service");
const express=require("express");
const { login } = require("../service/serviceReqTypeWisePerson.service");
const serviceReqType=express.Router();
const { authMiddlwar } = require("../Middelware/auth");

serviceReqType.use(authMiddlwar)
//getAll
serviceReqType.get('/',async(req,res)=>{
    const data=await getall();
    res.send(data)
})
//getbyID
serviceReqType.get('/:id',async(req,res)=>{
    const data=await getbyId(req.params.id);
    res.send(data)
})
//post
serviceReqType.post('/',async(req,res)=>{
    const data=await insert(req.body);
    res.send(data)
})
serviceReqType.post('/login',async(req,res)=>{
    const data=await login(req.body);
    res.send(data)
})
//delete
serviceReqType.delete('/:id',async(req,res)=>{
   const data=await deletebyid(req.params.id);
   res.send(data);
})
//update
serviceReqType.patch('/:id',async(req,res)=>{
    const data=await update(req.body,req.params.id);
    res.send(data)
})

module.exports=serviceReqType;