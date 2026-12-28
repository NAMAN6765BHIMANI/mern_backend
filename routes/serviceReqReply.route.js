const { getall, getbyId, insert, deletebyid, update } = require("../service/ServiceReqReply.service");
const express=require("express");
const { login } = require("../service/serviceReqTypeWisePerson.service");
const serviceReqReply=express.Router();
const { authMiddlwar } = require("../Middelware/auth");

serviceReqReply.use(authMiddlwar)
//getAll
serviceReqReply.get('/',async(req,res)=>{
    const data=await getall();
    res.send(data)
})
//getbyID
serviceReqReply.get('/:id',async(req,res)=>{
    const data=await getbyId(req.params.id);
    res.send(data)
})
//post
serviceReqReply.post('/',async(req,res)=>{
    const data=await insert(req.body);
    res.send(data)
})
serviceReqReply.post('/login',async(req,res)=>{
    const data=await login(req.body);
    res.send(data)
})
//delete
serviceReqReply.delete('/:id',async(req,res)=>{
   const data=await deletebyid(req.params.id);
   res.send(data);
})
//update
serviceReqReply.patch('/:id',async(req,res)=>{
    const data=await update(req.body,req.params.id);
    res.send(data)
})

module.exports=serviceReqReply;