const express = require("express");
const {
  insert,
  getall,
  DELETE,
  updateStatus,
} = require("../service/fdata.service");
const { authMiddlwar, requireRole } = require("../Middelware/auth");

const fdata = express.Router();

fdata.use(authMiddlwar);

fdata.post("/fdata", requireRole("Requester", "HOD"), async (req, res) => {
  const data = await insert(req.body, req.user);
  res.status(data.error ? data.statusCode || 400 : 201).json(data);
});

fdata.get("/getdata", async (req, res) => {
  const data = await getall(req.user);
  res.status(data.error ? 500 : 200).json(data);
});

fdata.delete(
  "/getdata/:id",
  requireRole("HOD", "Requester"),
  async (req, res) => {
    const data = await DELETE(req.params.id, req.user);
    res.status(data.error ? data.statusCode || 404 : 200).json(data);
  }
);

fdata.patch(
  "/status/:id",
  requireRole("HOD", "Technician"),
  async (req, res) => {
    const data = await updateStatus(req.body, req.params.id, req.user);
    res.status(data.error ? data.statusCode || 400 : 200).json(data);
  }
);

module.exports = fdata;
