const express = require("express");
const {
  getall,
  getbyId,
  insert,
  deletebyid,
  update,
} = require("../service/servicereqStatus.service");
const { login } = require("../service/serviceReqTypeWisePerson.service");
const { authMiddlwar } = require("../Middelware/auth");

const routesrs = express.Router();

routesrs.post("/login", async (req, res) => {
  const data = await login(req.body);
  res.status(data.error ? 401 : 200).json(data);
});

routesrs.use(authMiddlwar);

routesrs.get("/", async (req, res) => {
  const data = await getall();
  res.send(data);
});

routesrs.get("/:id", async (req, res) => {
  const data = await getbyId(req.params.id);
  res.send(data);
});

routesrs.post("/", async (req, res) => {
  const data = await insert(req.body);
  res.send(data);
});

routesrs.delete("/:id", async (req, res) => {
  const data = await deletebyid(req.params.id);
  res.send(data);
});

routesrs.patch("/:id", async (req, res) => {
  const data = await update(req.body, req.params.id);
  res.send(data);
});

module.exports = routesrs;
