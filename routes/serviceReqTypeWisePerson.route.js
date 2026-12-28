const {
  getall,
  getbyId,
  insert,
  deletebyid,
  update,
  login,
  register,
  getUsers,
} = require("../service/serviceReqTypeWisePerson.service");
const { authMiddlwar, requireRole } = require("../Middelware/auth");
const express = require("express");
const serReqTypeWise = express.Router();

serReqTypeWise.post("/register", async (req, res) => {
  const data = await register(req.body);
  res.status(data.error ? 400 : 201).json(data);
});

serReqTypeWise.post("/login", async (req, res) => {
  const data = await login(req.body);
  res.status(data.error ? 401 : 200).json(data);
});

serReqTypeWise.get("/me", authMiddlwar, (req, res) => {
  res.json({ error: false, user: req.user });
});

serReqTypeWise.get(
  "/users",
  authMiddlwar,
  requireRole("HOD", "Technician"),
  async (req, res) => {
    const data = await getUsers(req.query.role || "");
    res.status(data.error ? 500 : 200).json(data);
  }
);

serReqTypeWise.get("/", authMiddlwar, async (req, res) => {
  const data = await getall();
  res.json(data);
});

serReqTypeWise.get("/:id", authMiddlwar, async (req, res) => {
  const data = await getbyId(req.params.id);
  res.json(data);
});

serReqTypeWise.post("/", authMiddlwar, requireRole("HOD"), async (req, res) => {
  const data = await insert(req.body);
  res.json(data);
});

serReqTypeWise.delete(
  "/:id",
  authMiddlwar,
  requireRole("HOD"),
  async (req, res) => {
    const data = await deletebyid(req.params.id);
    res.json(data);
  }
);

serReqTypeWise.patch(
  "/:id",
  authMiddlwar,
  requireRole("HOD"),
  async (req, res) => {
    const data = await update(req.body, req.params.id);
    res.json(data);
  }
);

module.exports = serReqTypeWise;
