const express=require("express");
const { getall, getbyId, insert, deletebyid, update } = require("../service/servicedept.service");
const { login } = require("../service/serviceReqTypeWisePerson.service");
const { authMiddlwar } = require("../Middelware/auth");

const routers=express.Router();

routers.use(authMiddlwar)

routers.get('/',async(req,res)=>{
    const data=await getall();
    res.send(data)
})
//getbyID
routers.get('/:id',async(req,res)=>{
    const data=await getbyId(req.params.id);
    res.send(data)
})
//post
routers.post('/',async(req,res)=>{
    const data=await insert(req.body);
    res.send(data)
})
routers.post('/login',async(req,res)=>{
    const data=await login(req.body);
    res.send(data)
})
//delete
routers.delete('/:id',async(req,res)=>{
   const data=await deletebyid(req.params.id);
   res.send(data);
})
//update
routers.patch('/:id',async(req,res)=>{
    const data=await update(req.body,req.params.id);
    res.send(data)
})

module.exports=routers;