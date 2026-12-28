const express = require("express");
const { authMiddlwar } = require("../Middelware/auth");
const {
  getall,
  getbyId,
  insert,
  deletebyid,
  update,
} = require("../service/serviceReq.service");
const { login } = require("../service/serviceReqTypeWisePerson.service");

const servicereq = express.Router();

servicereq.post("/login", async (req, res) => {
  const data = await login(req.body);
  res.status(data.error ? 401 : 200).json(data);
});

servicereq.use(authMiddlwar);

servicereq.get("/", async (req, res) => {
  const data = await getall();
  res.send(data);
});

servicereq.get("/:id", async (req, res) => {
  const data = await getbyId(req.params.id);
  res.send(data);
});

servicereq.post("/", async (req, res) => {
  const data = await insert(req.body);
  res.send(data);
});

servicereq.delete("/:id", async (req, res) => {
  const data = await deletebyid(req.params.id);
  res.send(data);
});

servicereq.patch("/:id", async (req, res) => {
  const data = await update(req.body, req.params.id);
  res.send(data);
});

module.exports = servicereq;
